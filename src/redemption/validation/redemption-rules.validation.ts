import { BadRequestException } from "@nestjs/common";
import { RedemptionRulesDto } from "../dto/redemption-rules.dto";
import { UserEligiblity } from "../enum/user-eligiblity.enum";

export function validateRedemptionRules(dto:RedemptionRulesDto){

    //throw an exception if both unlimited uses and maxuses exist together
    if(dto.isUnlimitedUses && dto.maxUses){
        throw new BadRequestException('both unlimitedUses and maxUses cannot exist together');
    }

    //throw an exception if useLimit is present and the UserEligiblity type other than 'LIMITUSER'
    if(dto.userLimit && dto.userEligiblity!==UserEligiblity.LIMITUSER){
        throw new BadRequestException(`useLimit can only exist in case of ${UserEligiblity.LIMITUSER}`);
    }
}