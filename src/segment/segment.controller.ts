import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { SegmentService } from './segment.service';
import { CreateSegmentDto } from './dto/createSegment.dto';
import { ApiBody, ApiOperation, ApiQuery } from '@nestjs/swagger';

@Controller('segment')
export class SegmentController {
  constructor(private segmentService: SegmentService) {}

  @Post()
  @ApiBody({ type: CreateSegmentDto })
  @ApiOperation({ summary: 'Create New Segment' })
  async createSegment(@Body() createSegmentDto: CreateSegmentDto) {
    return await this.segmentService.createSegment(createSegmentDto);
  }

  @Get()
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiOperation({ summary: 'Get all Segments' })
  async findSegments(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return await this.segmentService.findSegments(page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Particular Segment' })
  async findOneSegment(@Param('id', ParseIntPipe) id: number) {
    return await this.segmentService.findOneSegment(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Particular Segment' })
  async deleteOneSegment(@Param('id', ParseIntPipe) id: number) {
    return await this.segmentService.deleteOneSegment(id);
  }
}
