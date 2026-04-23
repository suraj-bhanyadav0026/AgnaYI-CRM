import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/auth.middleware';
import axios from 'axios';

// The company uses n8n at agnayi2026.app.n8n.cloud
const N8N_URL = 'https://agnayi2026.app.n8n.cloud/webhook';

export const handleIncomingWebhook = async (req: Request, res: Response) => {
  try {
    const { eventType, data } = req.body;
    
    if (eventType === 'new_lead') {
      const lead = await prisma.lead.create({
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email,
          source: 'n8n',
          leadScore: 50,
        }
      });
      return res.status(201).json({ message: 'Lead captured via n8n', leadId: lead.id });
    }
    
    return res.status(200).json({ message: 'Webhook received but unhandled event type' });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return res.status(500).json({ message: 'Webhook processing failed', error: error.message });
  }
};

export const triggerOutgoingWebhook = async (eventType: string, payload: any) => {
  try {
    // Example: Notify n8n that a deal was closed
    await axios.post(`${N8N_URL}/${eventType}`, payload);
  } catch (error) {
    console.error(`Failed to trigger outgoing webhook for ${eventType}`);
  }
};
