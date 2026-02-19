import { getWixClient } from '@app/hooks/useWixClientServer';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { AcademyList } from '@app/components/AcademyList/AcademyList';

export const revalidate = 0;

export default async function AcademyPage() {
  const wixClient = await getWixClient();
  let courses: any[] = [];

  try {
    const response = await (
      wixClient.wixEvents.queryEvents() as any
    )
      .limit(20)
      .ascending('dateAndTimeSettings.startDate')
      .find();

    courses = response.items;
  } catch (e) {
    console.error('Failed to fetch courses:', e);
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-20">
      <AcademyList courses={courses} />
    </div>
  );
}
