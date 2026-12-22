import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.w_w4n8bwm {
  fill: currentColor;
  d: path("M18.316 18.786A1.83 1.83 0 0 1 15.764 21l-3.317-1.658a1 1 0 0 0-.894 0L8.236 21a1.83 1.83 0 0 1-2.552-2.214l4.735-14.205a1.667 1.667 0 0 1 3.162 0Z");
}
</style><path class="w_w4n8bwm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:navigation-alt-fill"} {...others} />);
}

export default Component;
