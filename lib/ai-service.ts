export interface DesignResult {
  imageUrl: string;
  style: string;
  colors: string[];
  processingTime: number;
}

const SAMPLE_IMAGES = [
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200',
];

export async function generateDesign(
  originalImage: string,
  style: string,
  colors: string[]
): Promise<DesignResult> {
  const startTime = Date.now();

  await new Promise(resolve => setTimeout(resolve, 3000));

  const randomIndex = Math.floor(Math.random() * SAMPLE_IMAGES.length);
  const designedImage = SAMPLE_IMAGES[randomIndex];

  const processingTime = Date.now() - startTime;

  return {
    imageUrl: designedImage,
    style,
    colors,
    processingTime,
  };
}

export async function saveDesign(design: DesignResult): Promise<{ id: string }> {
  await new Promise(resolve => setTimeout(resolve, 500));

  return {
    id: `design_${Date.now()}_${Math.random().toString(36).substring(7)}`,
  };
}

export async function getDesignHistory(userId: string): Promise<DesignResult[]> {
  await new Promise(resolve => setTimeout(resolve, 300));

  return [];
}
