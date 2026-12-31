import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a6py1x3bo {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M15 18v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2H8a1.582 1.582 0 0 1-1.372-2.364l3.216-5.628A2 2 0 0 1 11.58 9h.84a2 2 0 0 1 1.736 1.008l3.216 5.628A1.578 1.578 0 0 1 16 18Z");
}
</style><path class="a6py1x3bo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:woman-fill-round"} {...others} />);
}

export default Component;
