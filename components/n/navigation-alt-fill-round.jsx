import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qh8-dh8on {
  fill: currentColor;
  d: path("M17.888 17.502a2.387 2.387 0 0 1-3.335 2.892l-1.211-.605a3 3 0 0 0-2.684 0l-1.211.605a2.387 2.387 0 0 1-3.335-2.892L9.786 6.479a2.335 2.335 0 0 1 4.428-.001Z");
}
</style><path class="qh8-dh8on"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:navigation-alt-fill-round"} {...others} />);
}

export default Component;
