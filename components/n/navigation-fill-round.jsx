import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.smnlrac2x {
  fill: currentColor;
  d: path("M17.521 6.786a2.657 2.657 0 0 1 .349 4.897l-3.23 1.615a3 3 0 0 0-1.342 1.342l-1.615 3.23a2.657 2.657 0 0 1-4.897-.349l-3.47-10.41a3 3 0 0 1 3.795-3.795Z");
}
</style><path class="smnlrac2x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:navigation-fill-round"} {...others} />);
}

export default Component;
