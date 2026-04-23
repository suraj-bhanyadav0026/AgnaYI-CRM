import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createProperty = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, type, price, sizeSqft, city, area, pincode, rooms, amenities, facingDirection } = req.body;
    
    const property = await prisma.property.create({
      data: {
        title,
        description,
        type,
        price,
        sizeSqft,
        city,
        area,
        pincode,
        rooms,
        amenities,
        facingDirection,
        agentId: req.user.id,
        status: 'AVAILABLE'
      }
    });

    return res.status(201).json({ message: 'Property created successfully', property });
  } catch (error: any) {
    console.error('Create property error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getProperties = async (req: Request, res: Response) => {
  try {
    const { type, city, minPrice, maxPrice, status } = req.query;
    
    // Build query filter
    const filter: any = {};
    if (type) filter.type = type;
    if (city) filter.city = { contains: city, mode: 'insensitive' };
    if (status) filter.status = status;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.gte = Number(minPrice);
      if (maxPrice) filter.price.lte = Number(maxPrice);
    }

    const properties = await prisma.property.findMany({
      where: filter,
      include: {
        agent: { select: { fullName: true, phone: true } },
        images: { orderBy: { sortOrder: 'asc' } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.status(200).json(properties);
  } catch (error: any) {
    console.error('Get properties error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const getPropertyById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        agent: { select: { fullName: true, phone: true, email: true } },
        images: { orderBy: { sortOrder: 'asc' } }
      }
    });

    if (!property) return res.status(404).json({ message: 'Property not found' });

    // Increment view count async
    prisma.property.update({
      where: { id },
      data: { viewCount: { increment: 1 } }
    }).catch(console.error);

    return res.status(200).json(property);
  } catch (error: any) {
    console.error('Get property error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

export const updatePropertyStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const property = await prisma.property.update({
      where: { id },
      data: { status }
    });

    return res.status(200).json({ message: 'Property status updated', property });
  } catch (error: any) {
    console.error('Update property status error:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};
