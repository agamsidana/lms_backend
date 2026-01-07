import { Controller,Body, Post,UseGuards, Get, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { CampaignsService } from './campaigns.service';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { ApiBody,ApiHeader } from '@nestjs/swagger';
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

    @Get()
    @UseGuards(AuthGaurd)
    async findCampaigns(){
        return await this.campaignsService.findCampaigns()
    }

    // getting internal server error due to foreign key contraint
    @UseGuards(AuthGaurd)
    @Delete(':id')
    async deleteOneCampaign(@Param('id',ParseIntPipe) id:number){
        return await this.campaignsService.deleteOneCampaign(id);
    }
}
