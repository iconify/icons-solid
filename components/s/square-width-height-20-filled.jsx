import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":20,"height":20};
const content = `<style>.jzk0i-lge {
  fill: currentColor;
  d: path("M4.5 6a.5.5 0 0 1 0 1H4v10h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H3V7h-.5a.5.5 0 0 1 0-1zm11 0A2.5 2.5 0 0 1 18 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 15.5v-7A2.5 2.5 0 0 1 8.5 6zm2-4a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V4H7v.5a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 1 0V3h10v-.5a.5.5 0 0 1 .5-.5");
}
</style><path class="jzk0i-lge"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:square-width-height-20-filled"} {...others} />);
}

export default Component;
