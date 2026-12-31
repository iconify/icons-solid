import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.vp5652bon {
  fill: currentColor;
  d: path("M6 10.919V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v11h1a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h1v-4.078c0-1.518.69-2.955 1.877-3.904ZM18 8a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v1.539a5 5 0 0 1 5.123.679l1 .8A5 5 0 0 1 16 14.922V19h2Z");
}
</style><path class="vp5652bon"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:building-3-fill-round"} {...others} />);
}

export default Component;
