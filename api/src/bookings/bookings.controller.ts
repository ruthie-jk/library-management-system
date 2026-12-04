
import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { Role } from '@prisma/client';

@Controller()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('spaces')
  findSpaces() {
    return this.bookingsService.findSpaces();
  }

  @Post('bookings')
  @UseGuards(JwtAuthGuard)
  create(
    @Req() req: Request & { user: { userId: number } },
    @Body() data: CreateBookingDto,
  ) {
    return this.bookingsService.create(req.user.userId, data);
  }

  @Get('admin/bookings')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAll() {
    return this.bookingsService.findAll();
  }
}
