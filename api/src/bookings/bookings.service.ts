
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { BookingStatus } from '@prisma/client';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, data: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({
      where: { id: data.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    // Store the booking date and times consistently in UTC.
    const date = new Date(`${data.date}T00:00:00.000Z`);
    const startTime = new Date(
      `${data.date}T${data.startTime}:00.000Z`,
    );
    const endTime = new Date(
      `${data.date}T${data.endTime}:00.000Z`,
    );

    if (
      isNaN(date.getTime()) ||
      isNaN(startTime.getTime()) ||
      isNaN(endTime.getTime())
    ) {
      throw new BadRequestException('Invalid booking date or time');
    }

    if (endTime <= startTime) {
      throw new BadRequestException(
        'Booking end time must be after start time',
      );
    }

    const conflictingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: data.spaceId,
        date,
        status: {
          in: [BookingStatus.PENDING, BookingStatus.CONFIRMED],
        },
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked for the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: data.spaceId,
        date,
        startTime,
        endTime,
        status: BookingStatus.PENDING,
      },
    });
  }

 async findSpaces() {
  return this.prisma.space.findMany({
    orderBy: { name: 'asc' },
  });
}

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        space: true,
      },
      orderBy: { date: 'asc' },
    });
  }
}
