import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { SegmentService } from './segment.service';
import { CreateSegmentDto } from './dto/createSegment.dto';
import { ApiBody, ApiOperation } from '@nestjs/swagger';

@Controller('segment')
export class SegmentController {
    constructor(private segmentService:SegmentService ){}

    @Post()
    @ApiBody({type:CreateSegmentDto})
    @ApiOperation({summary:'Create New Segment'})
    async createSegment(@Body() createSegmentDto:CreateSegmentDto){
       return await this.segmentService.createSegment(createSegmentDto);
    }

    @Get()
    @ApiOperation({summary:'Get all Segments'})
    async findSegments(){
        return await this.segmentService.findSegments()
    }

    @Get(':id')
    @ApiOperation({summary:'Get a Particular Segment'})
    async findOneSegment(@Param('id',ParseIntPipe) id:number){
        return await this.segmentService.findOneSegment(id)
    }

    @Delete(':id')
    @ApiOperation({summary:'Delete a Particular Segment'})
    async deleteOneSegment(@Param('id',ParseIntPipe) id:number){
        return await this.segmentService.deleteOneSegment(id);
    }
}
