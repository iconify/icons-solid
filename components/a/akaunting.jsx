import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.n702n1bvk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.5 24c0 6.904-5.597 12.5-12.5 12.5c-6.904 0-12.5-5.596-12.5-12.5S17.095 11.5 24 11.5S36.5 17.098 36.5 24m-33 0h8m3.66 8.84l-5.658 5.657M30.25 34.83l4 6.929M44.5 24v20.5m-7-5.07v5.074m7-.004h-7");
}

.wsabklbcz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.45 39.47a20.5 20.5 0 1 1 7.05-15.475");
}
</style><path class="wsabklbcz"/><path class="n702n1bvk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:akaunting"} {...others} />);
}

export default Component;
