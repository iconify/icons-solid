import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cmx_wjpja {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.106 3.447A1 1 0 0 1 8 2h8a1 1 0 0 1 .894 1.447l-1.814 3.63l2.869 8.607c.119.359.026.755-.242 1.023l-5 5a1 1 0 0 1-1.414 0l-5-5a1 1 0 0 1-.242-1.023L8.92 7.077Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.h-x0ow4_p {
  d: path("M10 6h4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="cmx_wjpja"/><path class="h-x0ow4_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tie-bulk-sharp"} {...others} />);
}

export default Component;
