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

@Controller('campaigns')
export class CampaignsController {
  constructor(private campaignsService: CampaignsService) {}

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
}
