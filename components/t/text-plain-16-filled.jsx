import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":16,"height":16};
const content = `<style>.rwi3m2b2r {
  fill: currentColor;
  d: path("M4 7H3v1.5h3V7H5V4H4zm10 0h1v6h-1.5v-.5h-1v.5H11v-1H9.5V9.5H11v-1h2.5V7H11v1H9.5V6.5H11v-1h3zm-3 4.5h1.5V11h1v-1H11zM6.5 7h1v3h1v3H7v-3H2v3H.5v-3h1V7h1V4h1.25V2.5h1.5V4H6.5z");
}
</style><path class="rwi3m2b2r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:text-plain-16-filled"} {...others} />);
}

export default Component;
