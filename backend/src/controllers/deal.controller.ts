import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createDeal = async (req: AuthRequest, res: Response) => {
  try {
    const { leadId, clientId, propertyId, value, commissionAmount, expectedCloseDate } = req.body;
    
    const deal = await prisma.deal.create({
      data: {
        leadId,
        clientId,
        propertyId,
        agentId: req.user.id,
        value,
        commissionAmount,
        expectedCloseDate: new Date(expectedCloseDate),
        stage: 'INQUIRY'
      }
    });

    return res.status(201).json({ message: 'Deal created successfully', deal });
  } catch (error: any) {
    console.error('Create deal error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getDeals = async (req: AuthRequest, res: Response) => {
  try {
    const filter = req.user.role === 'AGENT' ? { agentId: req.user.id } : {};

    const deals = await prisma.deal.findMany({
      where: filter,
      include: {
        client: { select: { name: true, phone: true } },
        property: { select: { title: true, type: true } },
        agent: { select: { fullName: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.status(200).json(deals);
  } catch (error: any) {
    console.error('Get deals error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const updateDealStage = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { stage } = req.body;

    const updateData: any = { stage };
    if (stage === 'CLOSED') {
      updateData.closedDate = new Date();
    }

    const deal = await prisma.deal.update({
      where: { id },
      data: updateData
    });

    await prisma.interactionLog.create({
      data: {
        dealId: deal.id,
        agentId: req.user.id,
        type: 'VISIT',
        notes: `Deal moved to stage: ${stage}`
      }
    });

    return res.status(200).json({ message: 'Deal stage updated', deal });
  } catch (error: any) {
    console.error('Update deal stage error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};
