import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.rk1g04b_n {
  fill: currentColor;
  d: path("M4.75 7a.75.75 0 0 1 0 1.5H4.5v11h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5H3v-11h-.25a.75.75 0 0 1 0-1.5zm13.5 0A2.75 2.75 0 0 1 21 9.75v8.5A2.75 2.75 0 0 1 18.25 21h-8.5A2.75 2.75 0 0 1 7 18.25v-8.5A2.75 2.75 0 0 1 9.75 7zm-8.5 1.5c-.69 0-1.25.56-1.25 1.25v8.5c0 .69.56 1.25 1.25 1.25h8.5c.69 0 1.25-.56 1.25-1.25v-8.5c0-.69-.56-1.25-1.25-1.25zM20.25 2a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0V4.5h-11v.25a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 1 1.5 0V3h11v-.25a.75.75 0 0 1 .75-.75");
}
</style><path class="rk1g04b_n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:square-width-height-24-regular"} {...others} />);
}

export default Component;
