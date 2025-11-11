import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { CardsService } from './cards.service';
import { Card } from './card.entity';
import { CardAcceptance } from './card-acceptance.entity';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  create(@Body() body: { title: string; description?: string }): Promise<Card> {
    return this.cardsService.createCard(body.title, body.description);
  }

  @Post('add-to-group')
  addToGroup(@Body() body: { cardId: number; groupId: number }) {
    return this.cardsService.addCardToGroup(body.cardId, body.groupId);
  }

  @Post('accept')
  accept(@Body() body: { cardId: number; groupId: number; userId: number }): Promise<CardAcceptance> {
    return this.cardsService.acceptCard(body.cardId, body.groupId, body.userId);
  }

  @Get('group/:groupId')
  getGroupCards(@Param('groupId') groupId: number): Promise<Card[]> {
    return this.cardsService.getCardsForGroup(groupId);
  }
}
