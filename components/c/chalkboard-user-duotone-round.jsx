import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.t6zav9u9v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 11a3 3 0 1 1 6 0a3 3 0 0 1-6 0M3 21c0-2.209 2.239-4 5-4s5 1.791 5 4Z");
}

.yovz-4box {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0M3 21c0-2.21 2.239-4 5-4s5 1.79 5 4M3 6a3 3 0 0 1 3-3h11a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-1m-2-4l3-6");
}
</style><g class="ft5dv1b6b"><path class="t6zav9u9v"/><path class="yovz-4box"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chalkboard-user-duotone-round"} {...others} />);
}

export default Component;
