import { Controller,Body, Post,UseGuards } from '@nestjs/common';
import { CampaignsService } from './campaigns.service';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { ApiBody } from '@nestjs/swagger';
import { AuthGaurd } from 'src/auth/gaurd/auth.gaurd';

@Controller('campaigns')
export class CampaignsController {
    constructor(private campaignsService:CampaignsService){}

    @ApiBody({type:CreateDiscountCampaignDto})
    @UseGuards(AuthGaurd)
    @Post('/discount')
    async createDiscountCampaign(@Body() createDiscountCampaignDto:CreateDiscountCampaignDto){
       return await this.campaignsService.createDiscountCampaign(createDiscountCampaignDto);
    }
}
