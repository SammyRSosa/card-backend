import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Card } from './card.entity';
import { TrustGroup } from '../trust-groups/trust-group.entity';
import { User } from '../users/user.entity';
import { CardAcceptance } from './card-acceptance.entity';

@Injectable()
export class CardsService {
  constructor(
    @InjectRepository(Card)
    private cardsRepository: Repository<Card>,
    @InjectRepository(TrustGroup)
    private groupsRepository: Repository<TrustGroup>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(CardAcceptance)
    private acceptanceRepository: Repository<CardAcceptance>,
  ) {}

  async createCard(title: string, description?: string): Promise<Card> {
    const card = this.cardsRepository.create({ title, description });
    return this.cardsRepository.save(card);
  }

  async addCardToGroup(cardId: number, groupId: number): Promise<TrustGroup> {
    const card = await this.cardsRepository.findOne({ where: { id: cardId } });
    const group = await this.groupsRepository.findOne({ where: { id: groupId }, relations: ['cards'] });

    if (!card || !group) throw new Error('Card o grupo no encontrados');

    if (!group.cards.some(c => c.id === card.id)) {
      group.cards.push(card);
      await this.groupsRepository.save(group);
    }

    return group;
  }

  async acceptCard(cardId: number, groupId: number, userId: number): Promise<CardAcceptance> {
    const card = await this.cardsRepository.findOne({ where: { id: cardId } });
    const group = await this.groupsRepository.findOne({ where: { id: groupId } });
    const user = await this.usersRepository.findOne({ where: { id: userId } });

    if (!card || !group || !user) throw new Error('Card, grupo o usuario no encontrados');

    const existing = await this.acceptanceRepository.findOne({ where: { card, group, user } });
    if (existing) return existing; // ya aceptada

    const acceptance = this.acceptanceRepository.create({ card, group, user });
    return this.acceptanceRepository.save(acceptance);
  }

  async getCardsForGroup(groupId: number): Promise<Card[]> {
    const group = await this.groupsRepository.findOne({ where: { id: groupId }, relations: ['cards'] });
    if (!group) throw new Error('Grupo no encontrado');
    return group.cards;
  }
}
