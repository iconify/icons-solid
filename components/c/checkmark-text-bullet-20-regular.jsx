import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":20,"height":20};
const content = `<style>.kfyiazy8g {
  fill: currentColor;
  d: path("M3 15.5a1 1 0 1 1 0 2a1 1 0 0 1 0-2m14.5.5a.5.5 0 0 1 0 1h-11a.5.5 0 0 1 0-1zM16.146 3.647a.5.5 0 1 1 .707.707l-9 9a.5.5 0 0 1-.707 0l-3.5-3.5a.5.5 0 1 1 .708-.707L7.5 12.293z");
}
</style><path class="kfyiazy8g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:checkmark-text-bullet-20-regular"} {...others} />);
}

export default Component;
