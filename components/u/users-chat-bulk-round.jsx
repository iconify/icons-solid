import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hqr684bsd {
  d: path("M11 8h-1a3 3 0 1 1 0-6h4a3 3 0 0 1 .571 5.946l-1.739 2.609A1 1 0 0 1 11 10ZM2.315 19.443a4 4 0 0 1 4.48-2.363A4 4 0 0 1 10 21a1 1 0 0 1-2 0a2 2 0 0 0-4 0a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557m12 0a4 4 0 0 1 4.48-2.363A4 4 0 0 1 22 21a1 1 0 0 1-2 0a2 2 0 0 0-4 0a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557");
}

.lhgzysbsp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 8h-1a3 3 0 1 1 0-6h4a3 3 0 0 1 .571 5.946l-1.739 2.609A1 1 0 0 1 11 10Zm-8 4a3 3 0 1 1 6 0a3 3 0 0 1-6 0m12 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0M9 22H3a1 1 0 0 1-1-1c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 6 17c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 10 21a1 1 0 0 1-1 1m12 0h-6a1 1 0 0 1-1-1c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 18 17c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 22 21a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="lhgzysbsp"/><path class="hqr684bsd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:users-chat-bulk-round"} {...others} />);
}

export default Component;
