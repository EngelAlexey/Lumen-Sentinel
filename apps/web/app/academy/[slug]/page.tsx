import { getWixClient } from '@app/hooks/useWixClientServer';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { WixMediaImage } from '@app/components/Image/WixMediaImage';
import { getDatePart } from '@app/utils/date-formatter';
import Link from 'next/link';

export async function generateStaticParams() {
  const wixClient = await getWixClient();
  try {
    const { items } = await (wixClient.wixEvents.queryEvents() as any)
      .limit(10)
      .find();
    return items.map((event: any) => ({ slug: event.slug }));
  } catch (err) {
    return [];
  }
}

export default async function CoursePage({
  params,
}: {
  params: { slug: string };
}) {
  const wixClient = await getWixClient();
  let course: any | null = null;

  try {
    const { items } = await (
      wixClient.wixEvents.queryEvents({
        fields: [
          wixEvents.RequestedFields.DETAILS,
          wixEvents.RequestedFields.TEXTS,
          wixEvents.RequestedFields.REGISTRATION,
          wixEvents.RequestedFields.AGENDA,
        ],
      }) as any
    )
      .eq('slug', decodeURIComponent(params.slug))
      .limit(1)
      .find();

    course = items[0] || null;
  } catch (e) {
    console.error('Failed to fetch course:', e);
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Course Not Found</h1>
          <Link
            href="/academy"
            className="text-purple-500 hover:text-purple-400"
          >
            Back to Academy
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Hero Header */}
      <div className="relative h-[400px] sm:h-[500px] w-full overflow-hidden">
        <WixMediaImage
          media={course.mainImage}
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="absolute bottom-0 left-0 w-full p-8 sm:p-14">
          <div className="max-w-6xl mx-auto">
            <span className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-4 block">
              {course.location?.name || 'Online Course'}
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 max-w-4xl leading-tight">
              {course.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-purple-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>
                  {course.dateAndTimeSettings?.startDate
                    ? `Starts ${getDatePart(
                        new Date(course.dateAndTimeSettings.startDate),
                        'month',
                        course.dateAndTimeSettings.timeZoneId || 'UTC'
                      )} ${getDatePart(
                        new Date(course.dateAndTimeSettings.startDate),
                        'day',
                        course.dateAndTimeSettings.timeZoneId || 'UTC'
                      )}, ${getDatePart(
                        new Date(course.dateAndTimeSettings.startDate),
                        'year',
                        course.dateAndTimeSettings.timeZoneId || 'UTC'
                      )}`
                    : 'Flexible Schedule'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 sm:px-14 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-6 text-purple-400">
              About this Course
            </h2>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p className="text-lg leading-relaxed whitespace-pre-wrap">
                {course.description ||
                  course.shortDescription ||
                  'Course detailed description pending.'}
              </p>
            </div>
          </section>

          {course.about && (
            <section className="bg-zinc-900/30 p-8 rounded-xl border border-white/5">
              <h2 className="text-xl font-bold mb-4 text-white">
                What You'll Learn
              </h2>
              <p className="text-gray-400 whitespace-pre-wrap">
                {course.about}
              </p>
            </section>
          )}
        </div>

        {/* Sidebar / Enrollment */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-zinc-900 border border-white/10 rounded-xl p-6 shadow-2xl shadow-purple-900/20">
            <div className="text-3xl font-bold mb-2">
              Free
              <span className="text-sm font-normal text-gray-400 ml-2">
                Legacy Access
              </span>
            </div>

            <div className="mb-8 text-sm text-gray-400">
              Full access to curriculum, labs, and certification.
            </div>

            {course.registration?.status ===
              wixEvents.RegistrationStatusStatus.OPEN_TICKETS ||
            course.registration?.status ===
              wixEvents.RegistrationStatusStatus.OPEN_EXTERNAL ? (
              <a
                href={course.registration?.external?.url || '#'}
                target="_blank"
                className="block w-full bg-white text-black text-center font-bold py-4 rounded-lg hover:bg-purple-500 hover:text-white transition-all transform hover:-translate-y-1"
              >
                Enroll Now
              </a>
            ) : (
              <button
                disabled
                className="block w-full bg-zinc-800 text-gray-500 text-center font-bold py-4 rounded-lg cursor-not-allowed"
              >
                Enrollment Closed
              </button>
            )}

            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <svg
                  className="w-5 h-5 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Certificate of Completion</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <svg
                  className="w-5 h-5 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <span>10 Modules</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
