
import { calculateFine } from './fine-calculator.js';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { BorrowStatus } from '@prisma/client';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, data: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: data.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    if (book.availableCopies < 1) {
      throw new BadRequestException('This book is currently unavailable');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        book: true,
      },
      orderBy: { requestDate: 'desc' },
    });
  }

  async updateStatus(id: number, status: BorrowStatus, dueDate?: Date) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    if (status === BorrowStatus.BORROWED && !dueDate && !request.dueDate) {
      throw new BadRequestException(
        'A due date must be provided when marking a book as borrowed',
      );
    }

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = { status };

    if (dueDate) {
      data.dueDate = dueDate;
    }

    if (status === BorrowStatus.RETURNED) {
      if (!request.dueDate) {
        throw new BadRequestException(
          'This request has no due date recorded',
        );
      }

      const returnDate = new Date();
      data.returnDate = returnDate;
      data.fineAmount = calculateFine(request.dueDate, returnDate);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
    });
  }
}
