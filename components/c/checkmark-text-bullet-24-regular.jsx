import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hqml3lqat {
  fill: currentColor;
  d: path("M3.249 18.501a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5m18.001.5a.75.75 0 0 1 .102 1.493l-.102.007H6.75a.75.75 0 0 1-.102-1.493L6.75 19zM18.72 4.22a.75.75 0 1 1 1.06 1.06L9.53 15.53a.75.75 0 0 1-1.06 0l-4.25-4.25a.75.75 0 0 1 1.06-1.06L9 13.94z");
}
</style><path class="hqml3lqat"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:checkmark-text-bullet-24-regular"} {...others} />);
}

export default Component;
