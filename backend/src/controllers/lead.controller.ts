import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createLead = async (req: AuthRequest, res: Response) => {
  try {
    const { name, phone, email, budgetMin, budgetMax, locationPref, propertyTypePref, source } = req.body;
    
    // Auto-calculate basic score based on provided info
    let leadScore = 0;
    if (phone) leadScore += 20;
    if (email) leadScore += 10;
    if (budgetMax && budgetMax > 100000) leadScore += 30;
    if (propertyTypePref) leadScore += 20;

    const lead = await prisma.lead.create({
      data: {
        name,
        phone,
        email,
        budgetMin,
        budgetMax,
        locationPref,
        propertyTypePref,
        source,
        leadScore,
        status: 'NEW',
        // If agent creates it, they can auto-assign it to themselves, or admin can assign
        assignedToId: req.user.role !== 'ADMIN' ? req.user.id : undefined
      }
    });

    // Log the interaction
    await prisma.interactionLog.create({
      data: {
        leadId: lead.id,
        agentId: req.user.id,
        type: 'VISIT', // Assuming website or manual entry
        notes: `Lead created from ${source || 'Manual Entry'}`
      }
    });

    return res.status(201).json({ message: 'Lead created successfully', lead });
  } catch (error: any) {
    console.error('Create lead error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getLeads = async (req: AuthRequest, res: Response) => {
  try {
    // Agents only see their leads, Managers/Admins see all
    const filter = req.user.role === 'AGENT' ? { assignedToId: req.user.id } : {};

    const leads = await prisma.lead.findMany({
      where: filter,
      include: {
        assignedTo: {
          select: { id: true, fullName: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.status(200).json(leads);
  } catch (error: any) {
    console.error('Get leads error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getLeadById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const filter = req.user.role === 'AGENT' ? { assignedToId: req.user.id } : {};

    const lead = await prisma.lead.findFirst({
      where: { id, ...filter },
      include: {
        assignedTo: { select: { id: true, fullName: true } },
        interactions: {
          orderBy: { interactionDate: 'desc' },
          include: { agent: { select: { fullName: true } } }
        }
      }
    });

    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    return res.status(200).json(lead);
  } catch (error: any) {
    console.error('Get lead error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const updateLeadStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;

    const lead = await prisma.lead.update({
      where: { id },
      data: { status }
    });

    if (note) {
      await prisma.interactionLog.create({
        data: {
          leadId: lead.id,
          agentId: req.user.id,
          type: 'VISIT',
          notes: `Status changed to ${status}. Note: ${note}`
        }
      });
    }

    return res.status(200).json({ message: 'Lead status updated', lead });
  } catch (error: any) {
    console.error('Update lead status error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};
