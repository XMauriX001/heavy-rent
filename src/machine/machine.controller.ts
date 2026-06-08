import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { MachineService } from './machine.service';
import { Roles } from 'src/common/roles/roles.decorator';
import { RolesGuard } from 'src/common/roles/roles.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('machine')
@Controller('machine')
export class MachineController {
    constructor(private readonly machineService: MachineService) { }

    //GET - Ver todas las máquinas disponibles
    @Get()
    findAvailable() {
        return this.machineService.findAvailable();
    }

    @Post()
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    create(@Body() body: { name: string; description: string }, @Req() req) {
        return this.machineService.create({
            ...body,
            createdBy: { id: req.user.id }
        });
    }

    @Put(':id')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    update(@Param('id') id: number, @Body() body: Partial<{ name: string; description: string; available: boolean }>) {
        return this.machineService.update(id, body);
    }

    @Delete(':id')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    remove(@Param('id') id: number) {
        return this.machineService.remove(id);
    }
}