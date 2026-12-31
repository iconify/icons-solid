import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.v-nnktbxd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5.9 12h12.2M5.9 15h1m4.6 0h1m4.6 0h1m-15 3h6.6m4.6 0h6.6M5.9 6h1m10.2 0h1M5.9 9h3.8m4.6 0h3.8");
}
</style><path class="v-nnktbxd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mistral-duotone-round"} {...others} />);
}

export default Component;
