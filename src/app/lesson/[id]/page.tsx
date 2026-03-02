import LessonClient from '@/components/LessonClient';

interface LessonPageProps {
  params: Promise<{ id: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { id } = await params;

  return <LessonClient lessonId={id} />;
}
