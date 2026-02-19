'use client';
import { WixMediaImage } from '@app/components/Image/WixMediaImage';
import { getDatePart } from '@app/utils/date-formatter';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { useState } from 'react';
import Link from 'next/link';

export const AcademyList = ({ courses }: { courses: any[] }) => {
  const [expandCourseId, setExpandCourseId] = useState(
    {} as Record<string, boolean>
  );

  return (
    <div className="px-8 sm:px-0 max-w-5xl mx-auto text-white">
      <h1 className="uppercase text-4xl sm:text-6xl text-center sm:text-left mb-12 font-bold tracking-tighter text-purple-500">
        Lumen Academy
      </h1>

      {(!courses || courses.length === 0) ? (
        <div className="flex flex-col items-center justify-center py-20 border border-white/10 rounded-xl bg-zinc-900/30">
          <div className="w-16 h-16 bg-purple-900/20 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">No Active Courses</h2>
          <p className="text-gray-400 text-center max-w-md">
            Our academy modules are currently being updated. Check back soon for new cybersecurity content.
          </p>
          <p className="mt-4 text-xs text-gray-600 bg-gray-900 px-3 py-1 rounded">
            Admin Note: Add "Events" in your Wix Dashboard to populate this list.
          </p>
        </div>
      ) : (
        <div className="grid gap-8">
          {courses.map((course) => (
            <div
              className="group/course flex flex-col sm:flex-row bg-zinc-900/50 border border-white/10 hover:border-purple-500 transition-all duration-300 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20"
              key={course._id}
            >
              {/* Image Section */}
              <div className="w-full sm:w-[280px] h-[200px] sm:h-auto relative overflow-hidden">
                <WixMediaImage
                  media={course.mainImage}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover/course:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover/course:bg-transparent transition-colors duration-300" />
              </div>

              {/* Content Section */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono text-purple-400 border border-purple-500/30 px-2 py-1 rounded">
                      {course.dateAndTimeSettings?.startDate
                        ? `STARTS: ${getDatePart(
                          new Date(course.dateAndTimeSettings.startDate),
                          'month',
                          course.dateAndTimeSettings.timeZoneId || 'UTC'
                        )} ${getDatePart(
                          new Date(course.dateAndTimeSettings.startDate),
                          'day',
                          course.dateAndTimeSettings.timeZoneId || 'UTC'
                        )}`
                        : 'SELF-PACED'}
                    </span>
                    {course.location?.name && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3 w-3"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {course.location.name}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mb-2 group-hover/course:text-purple-400 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-gray-400 text-sm line-clamp-2">
                    {course.shortDescription ||
                      'Master the art of digital defense with this comprehensive module.'}
                  </p>

                  {/* Expanded Details */}
                  <div
                    className={`text-sm text-gray-300 transition-all duration-300 ease-in-out overflow-hidden ${expandCourseId[course._id!]
                        ? 'max-h-40 mt-4 opacity-100'
                        : 'max-h-0 opacity-0'
                      }`}
                  >
                    <p className="border-t border-white/10 pt-4">
                      {course.about ||
                        'Detailed syllabus available upon enrollment. Includes certification of completion.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                  <button
                    onClick={() =>
                      setExpandCourseId((prev) => ({
                        ...prev,
                        [course._id!]: !prev[course._id!],
                      }))
                    }
                    className="text-sm text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    {expandCourseId[course._id!] ? 'Less Info' : 'More Info'}
                    <svg
                      className={`w-4 h-4 transition-transform ${expandCourseId[course._id!] ? 'rotate-180' : ''
                        }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  <Link
                    href={`/academy/${course.slug}`}
                    className="bg-white text-black text-sm font-bold px-6 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition-all transform hover:-translate-y-0.5"
                  >
                    Start Learning
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
