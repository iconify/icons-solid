import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.kp6wd3ola {
  fill: currentColor;
  d: path("M4 4v1h16V4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V7H4v1a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0m1 7v4a1 1 0 0 0 2 0v-4h2v3a1 1 0 0 0 2 0v-3h2v3a1 1 0 0 0 2 0v-3h2v4a1 1 0 0 0 2 0v-4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3");
}
</style><path class="kp6wd3ola"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-measure-fill"} {...others} />);
}

export default Component;
