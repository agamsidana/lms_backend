import { Controller,Body, Post } from '@nestjs/common';
import { CampaignsService } from './campaigns.service';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('campaigns')
export class CampaignsController {
    constructor(private campaignsService:CampaignsService){}

    @ApiBody({type:CreateDiscountCampaignDto})
    @Post('/discount')
    async createDiscountCampaign(@Body() createDiscountCampaignDto:CreateDiscountCampaignDto){
       return await this.campaignsService.createDiscountCampaign(createDiscountCampaignDto);
    }
}
