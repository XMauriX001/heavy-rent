import { Controller, Get, Post, UseGuards, Body, Req, Patch, Param } from '@nestjs/common';
import { RentalsService } from './rentals.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('rentals')
@ApiBearerAuth()
@Controller('rentals')
export class RentalsController {
    constructor(private readonly rentalsService: RentalsService) { }

    //GET - Solicitudes - todas
    @Get()
    @UseGuards(AuthGuard('jwt'))
    findAll(@Req() req) {
        return this.rentalsService.findAll();
    }

    //GET -Solicitudes -personales
    @Get('my-rentals')
    @UseGuards(AuthGuard('jwt'))
    findByUser(@Req() req) {
        return this.rentalsService.findByUser(req.user.id);
    }

    //POST - Solicitudes - Crear
    @Post()
    @UseGuards(AuthGuard('jwt'))
    create(@Body() body: { machineId: number; startDate: Date; endDate: Date }, @Req() req) {
        return this.rentalsService.create({
            ...body,
            userId: req.user.id,
        });
    }

    //PATCH - Solicitudes - Actualizar estado
    @Patch(':id/status')
    @UseGuards(AuthGuard('jwt'))
    updateStatus(@Param('id') id: number, @Body() body: { status: string }) {
        return this.rentalsService.updateStatus(id, body.status);
    }

}