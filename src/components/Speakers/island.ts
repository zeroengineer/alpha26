import { softBlock } from '@/lib/motion/reveal';

export default function speakers(section: HTMLElement): void {
  section.querySelectorAll<HTMLElement>('[data-slide], .block__lede').forEach((el) => softBlock(el, { out: true }));
}
