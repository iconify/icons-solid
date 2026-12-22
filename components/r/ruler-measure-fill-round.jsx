import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cmv3cbkmf {
  fill: currentColor;
  d: path("M4 4v1h16V4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V7H4v1a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0m3 7h2v3a1 1 0 0 0 2 0v-3h2v3a1 1 0 0 0 2 0v-3h2v4a1 1 0 0 0 2 0v-3.874A4.01 4.01 0 0 1 22 15v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-2a4.006 4.006 0 0 1 3-3.874V15a1 1 0 0 0 2 0Z");
}
</style><path class="cmv3cbkmf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-measure-fill-round"} {...others} />);
}

export default Component;
