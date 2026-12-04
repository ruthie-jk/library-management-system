
import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { Role, BorrowStatus } from '@prisma/client';
import { Request } from 'express';
import { Req } from '@nestjs/common';

@Controller()
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Post('borrow-requests')
  @UseGuards(JwtAuthGuard)
  create(
    @Req() req: Request & { user: { userId: number } },
    @Body() data: CreateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.create(req.user.userId, data);
  }

  @Get('admin/borrow-requests')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  @Patch('admin/borrow-requests/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: BorrowStatus; dueDate?: string },
  ) {
    return this.borrowRequestsService.updateStatus(
      id,
      body.status,
      body.dueDate ? new Date(body.dueDate) : undefined,
    );
  }
}
