import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.arhvtbbap {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 9V7a3 3 0 0 1 3-3a1 1 0 0 1 0 2a.997.997 0 0 0-1 1v1h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm6 0V7a3 3 0 0 1 3-3a1 1 0 0 1 0 2a.997.997 0 0 0-1 1v1h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.sfrkfbc8x {
  d: path("M21 6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="arhvtbbap"/><path class="sfrkfbc8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:blockquote-alt-bulk-sharp"} {...others} />);
}

export default Component;
