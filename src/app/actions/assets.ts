"use server";

import { prisma } from '@/lib/prisma';

export async function getAssets(category?: string) {
  try {
    const assets = await prisma.asset.findMany({
      where: category ? { category } : {},
      orderBy: { createdAt: 'desc' },
    });
    return assets;
  } catch (error) {
    console.error('Failed to fetch assets:', error);
    return [];
  }
}

export async function addAsset(data: any) {
  try {
    const asset = await prisma.asset.create({
      data: {
        code: data.code,
        name: data.name,
        category: data.category,
        dept: data.dept,
        status: data.status || 'Hoạt động',
        specs: data.specs,
      }
    });
    return { success: true, asset };
  } catch (error) {
    console.error('Failed to add asset:', error);
    return { success: false, error: 'Mã tài sản đã tồn tại hoặc dữ liệu không hợp lệ.' };
  }
}
