import { Controller,Body, Post,UseGuards, Get, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { CampaignsService } from './campaigns.service';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { ApiBody} from '@nestjs/swagger';
import { AuthGaurd } from 'src/auth/gaurd/auth.gaurd';
import { EvaluateDiscountDto } from './evaluation/dto/evaluate-discount.dto';
import { CampaingEvaluationService } from './evaluation/campaign-evaluation.service';
import { EvaluateInputDto } from './evaluation/dto/evaluate-input.dto';
import { CreateLoyaltyCampaignDto } from './dto/createLoyalty-campaign.dto';

@Controller('campaigns')
export class CampaignsController {
    constructor(private campaignsService:CampaignsService,private campaignEvaluationService:CampaingEvaluationService){}

    @ApiBody({type:CreateDiscountCampaignDto})
    // @UseGuards(AuthGaurd)
    @Post('/discount')
    async createDiscountCampaign(@Body() createDiscountCampaignDto:CreateDiscountCampaignDto){
       return await this.campaignsService.createDiscountCampaign(createDiscountCampaignDto);
    }

    @ApiBody({type:CreateLoyaltyCampaignDto})
    @Post('/loyalty')
    async createLoyaltyCampaign(@Body() createLoyaltyCampaignDto:CreateLoyaltyCampaignDto){
        return await this.campaignsService.createLoyaltyCampaign(createLoyaltyCampaignDto);
    }

    @Get()
    // @UseGuards(AuthGaurd)
    async findCampaigns(){
        return await this.campaignsService.findCampaigns()
    }

    @Get(':id')
    @UseGuards(AuthGaurd)
    async findOneCampaign(@Param('id',ParseIntPipe) id:number){
        return await this.campaignsService.findOneCampaign(id);
    }

    // getting internal server error due to foreign key contraint(to be fixed)
    //@UseGuards(AuthGaurd)
    @Delete(':id')
    async deleteOneCampaign(@Param('id',ParseIntPipe) id:number){
        return await this.campaignsService.deleteOneCampaign(id);
    }

    @ApiBody({type:EvaluateDiscountDto})
    @Post('/evaluate')
    evaluateCampaign(@Body() evaluateDiscountDto:EvaluateDiscountDto){
        return this.campaignEvaluationService.evaluate(evaluateDiscountDto);
    }

    @ApiBody({type:EvaluateInputDto})
    @Post('/evaluate-all')
    evaluateAllCampaigns(@Body() evaluateInputDto:EvaluateInputDto){
        return this.campaignEvaluationService.evaluateAll(evaluateInputDto);
    }
}
