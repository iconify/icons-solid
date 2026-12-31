import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ba7f69whd {
  fill: currentColor;
  d: path("M15 4h1a1 1 0 0 1 0 2h-1v1a1 1 0 0 1-2 0V6h-1a1 1 0 0 1 0-2h1V3a1 1 0 0 1 2 0ZM4 7v3h2v9H4v2a1 1 0 0 1-2 0V7a1 1 0 0 1 2 0m16 12H8v-9h9a5 5 0 0 1 5 5v6a1 1 0 0 1-2 0Z");
}
</style><path class="ba7f69whd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hospital-bed-fill-round"} {...others} />);
}

export default Component;
