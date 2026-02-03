import {
  Body,
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { ApiBody, ApiOperation, ApiQuery } from '@nestjs/swagger';

@Controller('promotion')
export class PromotionController {
  constructor(private promotionService: PromotionService) {}

  @ApiBody({ type: CreatePromotionDto })
  @ApiOperation({ summary: 'Create promotion' })
  @Post()
  async createPromotion(@Body() createPromotionDto: CreatePromotionDto) {
    return await this.promotionService.createPromotion(createPromotionDto);
  }

  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiOperation({ summary: 'Get all Promotions' })
  @Get()
  async findPromotions(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return await this.promotionService.findPromotions(page, limit);
  }

  @ApiOperation({ summary: 'Delete a particular Promotion' })
  @Delete(':id')
  async deleteOnePromotion(@Param('id') id: number) {
    return await this.promotionService.deleteOne(id);
  }
}
