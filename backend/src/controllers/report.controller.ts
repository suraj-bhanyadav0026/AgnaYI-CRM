import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest, authorizeRole } from '../middlewares/auth.middleware';

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
  try {
    const totalLeads = await prisma.lead.count();
    const activeDeals = await prisma.deal.count({ where: { stage: { notIn: ['CLOSED'] } } });
    const closedDeals = await prisma.deal.count({ where: { stage: 'CLOSED' } });
    
    const revenueAgg = await prisma.deal.aggregate({
      where: { stage: 'CLOSED' },
      _sum: { value: true, commissionAmount: true }
    });

    const leadsBySource = await prisma.lead.groupBy({
      by: ['source'],
      _count: { source: true }
    });

    return res.status(200).json({
      totalLeads,
      activeDeals,
      closedDeals,
      totalRevenue: revenueAgg._sum.value || 0,
      totalCommission: revenueAgg._sum.commissionAmount || 0,
      leadsBySource
    });
  } catch (error: any) {
    return res.status(500).json({ message: 'Error fetching reports', error: error.message });
  }
};
