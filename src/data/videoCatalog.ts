/**
 * Centralized YouTube video catalog for all 24 lessons.
 * Teachers or administrators can replace `videoId` values with verified institutional
 * YouTube video IDs. Every lesson automatically falls back to the built-in Animated Lesson
 * player when offline or when a placeholder ID is used.
 */
export interface VideoCatalogEntry {
  lessonId: string;
  provider: 'youtube' | 'none';
  videoId?: string;
  titleEn: string;
  durationSec: number;
}

export const VIDEO_CATALOG: Record<string, VideoCatalogEntry> = {
  'lesson-1-1': { lessonId: 'lesson-1-1', provider: 'none', titleEn: 'Meet the Farm Tractor & Implements', durationSec: 180 },
  'lesson-1-2': { lessonId: 'lesson-1-2', provider: 'none', titleEn: 'Combine Harvesters and Balers', durationSec: 195 },
  'lesson-1-3': { lessonId: 'lesson-1-3', provider: 'none', titleEn: 'Dimensions, Power & Machine Specs', durationSec: 175 },
  'lesson-2-1': { lessonId: 'lesson-2-1', provider: 'none', titleEn: 'Diesel Engine Architecture', durationSec: 210 },
  'lesson-2-2': { lessonId: 'lesson-2-2', provider: 'none', titleEn: 'Fuel, Air & Cooling Systems', durationSec: 190 },
  'lesson-2-3': { lessonId: 'lesson-2-3', provider: 'none', titleEn: 'Lubrication & Oil Pressure', durationSec: 185 },
  'lesson-3-1': { lessonId: 'lesson-3-1', provider: 'none', titleEn: 'Hydraulic Pump, Valve & Cylinder', durationSec: 220 },
  'lesson-3-2': { lessonId: 'lesson-3-2', provider: 'none', titleEn: 'Gearbox, Clutch & Drivetrain', durationSec: 200 },
  'lesson-3-3': { lessonId: 'lesson-3-3', provider: 'none', titleEn: 'PTO Shaft & Three-Point Hitch', durationSec: 195 },
  'lesson-4-1': { lessonId: 'lesson-4-1', provider: 'none', titleEn: 'Essential Workshop Hand Tools', durationSec: 170 },
  'lesson-4-2': { lessonId: 'lesson-4-2', provider: 'none', titleEn: 'Power Tools & Torque Wrenches', durationSec: 185 },
  'lesson-4-3': { lessonId: 'lesson-4-3', provider: 'none', titleEn: 'Measuring with Calipers & Gauges', durationSec: 190 },
  'lesson-5-1': { lessonId: 'lesson-5-1', provider: 'none', titleEn: 'Daily & Seasonal Maintenance', durationSec: 200 },
  'lesson-5-2': { lessonId: 'lesson-5-2', provider: 'none', titleEn: 'Diagnosing Tractor Faults', durationSec: 215 },
  'lesson-5-3': { lessonId: 'lesson-5-3', provider: 'none', titleEn: 'Service Checklists & Repair Logs', durationSec: 190 },
  'lesson-6-1': { lessonId: 'lesson-6-1', provider: 'none', titleEn: 'Personal Protective Equipment (PPE)', durationSec: 175 },
  'lesson-6-2': { lessonId: 'lesson-6-2', provider: 'none', titleEn: 'Warning Signs & Lockout Rules', durationSec: 185 },
  'lesson-6-3': { lessonId: 'lesson-6-3', provider: 'none', titleEn: 'PTO & Slope Safety Briefing', durationSec: 200 },
  'lesson-7-1': { lessonId: 'lesson-7-1', provider: 'none', titleEn: 'Tillage, Ploughing & Seeding', durationSec: 210 },
  'lesson-7-2': { lessonId: 'lesson-7-2', provider: 'none', titleEn: 'Crop Protection & Irrigation Systems', durationSec: 205 },
  'lesson-7-3': { lessonId: 'lesson-7-3', provider: 'none', titleEn: 'Harvesting & Grain Storage', durationSec: 195 },
  'lesson-8-1': { lessonId: 'lesson-8-1', provider: 'none', titleEn: 'GPS Auto-Steer & Sensors', durationSec: 220 },
  'lesson-8-2': { lessonId: 'lesson-8-2', provider: 'none', titleEn: 'Agricultural Drones & Autonomous Fleets', durationSec: 215 },
  'lesson-8-3': { lessonId: 'lesson-8-3', provider: 'none', titleEn: 'Ordering Parts & AgroTech Pitching', durationSec: 205 },
};
