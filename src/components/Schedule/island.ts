import { softBlock } from '@/lib/motion/reveal';

/** Each timetable row focuses in as it scrolls up (softBlock respects reduced motion). */
export default function schedule(section: HTMLElement): void {
  section.querySelectorAll<HTMLElement>('[data-session]').forEach((el) => softBlock(el));
}
