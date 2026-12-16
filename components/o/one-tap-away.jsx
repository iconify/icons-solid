import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.zgi6vkv7j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.764 18.82c3.432-3.294 8.094-5.308 13.236-5.308s9.804 2.014 13.236 5.308M14.323 35.76v-3.09c0-5.345 4.333-9.677 9.677-9.677s9.677 4.332 9.677 9.677v3.092");
}
</style><circle class="cpk0fnbgt"/><path class="zgi6vkv7j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:one-tap-away"} {...others} />);
}

export default Component;
