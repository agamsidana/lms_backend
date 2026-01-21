import {
  Controller,
  Body,
  Post,
  UseGuards,
  Get,
  Delete,
  Param,
  ParseIntPipe,
  Query,
  DefaultValuePipe,
} from '@nestjs/common';
import { CampaignsService } from './campaigns.service';
import { CreateDiscountCampaignDto } from './dto/creatediscount-campaign.dto';
import { ApiBody, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { AuthGaurd } from 'src/auth/gaurd/auth.gaurd';
import { EvaluateDiscountDto } from './evaluation/dto/evaluate-discount.dto';
import { CampaingEvaluationService } from './evaluation/campaign-evaluation.service';
import { EvaluateInputDto } from './evaluation/dto/evaluate-input.dto';
import { CreateLoyaltyCampaignDto } from './dto/createLoyalty-campaign.dto';

@Controller('campaigns')
export class CampaignsController {
  constructor(
    private campaignsService: CampaignsService,
    private campaignEvaluationService: CampaingEvaluationService,
  ) {}

  @ApiBody({ type: CreateDiscountCampaignDto })
  @ApiOperation({ summary: 'create discount coupon campaign' })
  // @UseGuards(AuthGaurd)
  @Post('/discount')
  async createDiscountCampaign(
    @Body() createDiscountCampaignDto: CreateDiscountCampaignDto,
  ) {
    return await this.campaignsService.createDiscountCampaign(
      createDiscountCampaignDto,
    );
  }

  @ApiBody({ type: CreateLoyaltyCampaignDto })
  @ApiOperation({ summary: 'create loyalty coupon campaign' })
  @Post('/loyalty')
  async createLoyaltyCampaign(
    @Body() createLoyaltyCampaignDto: CreateLoyaltyCampaignDto,
  ) {
    return await this.campaignsService.createLoyaltyCampaign(
      createLoyaltyCampaignDto,
    );
  }

  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiOperation({ summary: 'Get all Campaigns' })
  @Get()
  // @UseGuards(AuthGaurd)
  async findCampaigns(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return await this.campaignsService.findCampaigns(page, limit);
  }

  @ApiOperation({ summary: 'Get a particular Campaign' })
  @Get(':id')
  @UseGuards(AuthGaurd)
  async findOneCampaign(@Param('id', ParseIntPipe) id: number) {
    return await this.campaignsService.findOneCampaign(id);
  }

  //@UseGuards(AuthGaurd)
  @ApiOperation({ summary: 'Delete a particular Campaign' })
  @Delete(':id')
  async deleteOneCampaign(@Param('id', ParseIntPipe) id: number) {
    return await this.campaignsService.deleteOneCampaign(id);
  }

  @ApiBody({ type: EvaluateDiscountDto })
  @ApiOperation({
    summary:
      'Evaluate Discount based on particular discount Campaign and cartTotal',
  })
  @Post('/evaluate-discount')
  evaluateCampaign(@Body() evaluateDiscountDto: EvaluateDiscountDto) {
    return this.campaignEvaluationService.evaluateDiscount(evaluateDiscountDto);
  }

  @ApiBody({ type: EvaluateInputDto })
  @ApiOperation({
    summary: 'Evaluate Best discount from all Discount Campaigns',
  })
  @Post('/discount/evaluate-best')
  evaluateAllCampaigns(@Body() evaluateInputDto: EvaluateInputDto) {
    return this.campaignEvaluationService.evaluateAllDiscount(evaluateInputDto);
  }
}
