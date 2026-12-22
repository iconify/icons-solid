import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.otmfr6bsh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 20H9a1 1 0 0 1-1-1v-5H4a1.002 1.002 0 0 1-.707-1.707l8-8a1 1 0 0 1 1.414 0l8 8A1 1 0 0 1 20 14h-4v5a1 1 0 0 1-1 1");
}

.zb_g5i0qj {
  d: path("M9 20a1 1 0 0 1-1-1v-5H4a1.002 1.002 0 0 1-.707-1.707l8-8a1 1 0 0 1 1.414 0l8 8A1 1 0 0 1 20 14h-4v5a1 1 0 0 1-1 1Zm5-2v-5a1 1 0 0 1 1-1h2.586L12 6.414L6.414 12H9a1 1 0 0 1 1 1v5Z");
}
</style><g class="cuyn6tgcc"><path class="otmfr6bsh"/><path class="zb_g5i0qj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:shift-bulk-sharp"} {...others} />);
}

export default Component;
