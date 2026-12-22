import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.wrdztkvmw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 6l7.103 2.368a.828.828 0 0 1 .108 1.526l-5.615 2.808a2 2 0 0 0-.894.894l-2.808 5.615a.828.828 0 0 1-1.526-.108L3.632 4.897a1 1 0 0 1 1.265-1.265z");
}
</style><path class="wrdztkvmw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:navigation-duocolor"} {...others} />);
}

export default Component;
