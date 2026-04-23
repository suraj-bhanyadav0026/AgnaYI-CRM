import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createClient = async (req: AuthRequest, res: Response) => {
  try {
    const { name, phone, email, type, preferences, tags } = req.body;
    
    const client = await prisma.client.create({
      data: {
        name,
        phone,
        email,
        type, // BUYER or SELLER
        preferences,
        tags,
        agentId: req.user.id
      }
    });

    return res.status(201).json({ message: 'Client created successfully', client });
  } catch (error: any) {
    console.error('Create client error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getClients = async (req: AuthRequest, res: Response) => {
  try {
    const filter = req.user.role === 'AGENT' ? { agentId: req.user.id } : {};

    const clients = await prisma.client.findMany({
      where: filter,
      include: {
        agent: { select: { fullName: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.status(200).json(clients);
  } catch (error: any) {
    console.error('Get clients error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getClientById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const filter = req.user.role === 'AGENT' ? { agentId: req.user.id } : {};

    const client = await prisma.client.findFirst({
      where: { id, ...filter },
      include: {
        agent: { select: { fullName: true } },
        deals: true,
        interactions: {
          orderBy: { interactionDate: 'desc' },
          include: { agent: { select: { fullName: true } } }
        }
      }
    });

    if (!client) return res.status(404).json({ message: 'Client not found' });

    return res.status(200).json(client);
  } catch (error: any) {
    console.error('Get client error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};
