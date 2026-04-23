import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/auth.middleware';

export const logInteraction = async (req: AuthRequest, res: Response) => {
  try {
    const { leadId, clientId, dealId, type, notes, durationMins, sentiment } = req.body;
    
    const interaction = await prisma.interactionLog.create({
      data: {
        leadId,
        clientId,
        dealId,
        agentId: req.user.id,
        type, // CALL, SMS, EMAIL, VISIT, WHATSAPP
        notes,
        durationMins,
        sentiment
      }
    });

    return res.status(201).json({ message: 'Interaction logged successfully', interaction });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error logging interaction', error: error.message });
  }
};

export const getInteractions = async (req: AuthRequest, res: Response) => {
  try {
    const { leadId, clientId, dealId } = req.query;
    
    const filter: any = {};
    if (leadId) filter.leadId = leadId;
    if (clientId) filter.clientId = clientId;
    if (dealId) filter.dealId = dealId;

    if (req.user.role === 'AGENT') {
      filter.agentId = req.user.id;
    }

    const interactions = await prisma.interactionLog.findMany({
      where: filter,
      include: {
        agent: { select: { fullName: true } }
      },
      orderBy: { interactionDate: 'desc' }
    });

    return res.status(200).json(interactions);
  } catch (error: any) {
    return res.status(500).json({ message: 'Error fetching interactions', error: error.message });
  }
};

export const sendSms = async (req: AuthRequest, res: Response) => {
  try {
    const { to, message, leadId } = req.body;
    // Mock Twilio Integration
    console.log(`[Twilio Mock] Sending SMS to ${to}: ${message}`);
    
    // Log it
    const log = await prisma.interactionLog.create({
      data: {
        agentId: req.user.id,
        type: 'SMS',
        notes: `Outbound SMS: ${message}`,
        leadId
      }
    });

    return res.status(200).json({ message: 'SMS sent successfully', log });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error sending SMS', error: error.message });
  }
};
