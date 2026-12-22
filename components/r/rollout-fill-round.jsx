import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.am-4_zb3e {
  fill: currentColor;
  d: path("m18.707 4.293l3 3a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L18.586 9H16a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3h-2a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3H3a1 1 0 0 1 0-2h3a1 1 0 0 0 1-1v-2a3 3 0 0 1 3-3h2a.997.997 0 0 0 1-1v-2a3 3 0 0 1 3-3h2.586l-1.293-1.293a1 1 0 0 1 1.414-1.414");
}
</style><path class="am-4_zb3e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:rollout-fill-round"} {...others} />);
}

export default Component;
