import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.tw8792oez {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.387 20.836A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.727-5.958M16 16a2 2 0 1 1 2 2m0 3h.01");
}
</style><path class="tw8792oez"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chat-circle-help-corner-sharp"} {...others} />);
}

export default Component;
