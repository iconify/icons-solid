import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.g5l-s_b_k {
  fill: currentColor;
  d: path("M5 4a.997.997 0 0 0-1 1v4a1 1 0 0 1 0 2a2 2 0 0 1-2-2V5a3 3 0 0 1 3-3h4a2 2 0 0 1 2 2a1 1 0 0 1-2 0Zm5 3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3m12 8v4a3 3 0 0 1-3 3h-4a2 2 0 0 1-2-2a1 1 0 0 1 2 0h4a1 1 0 0 0 1-1v-4a1 1 0 0 1 0-2a2 2 0 0 1 2 2");
}
</style><path class="g5l-s_b_k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bring-to-front-fill-round"} {...others} />);
}

export default Component;
