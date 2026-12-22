import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.rg2dx-bnw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 5l8.217 1.826a1 1 0 0 1 .783.976v8.396a1 1 0 0 1-.783.976l-16.24 3.61A.802.802 0 0 1 3 20V4c0-.513.475-.894.976-.783z");
}
</style><path class="rg2dx-bnw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:trapezoid-duocolor"} {...others} />);
}

export default Component;
