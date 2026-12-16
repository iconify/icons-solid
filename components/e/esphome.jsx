import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.cse74kbrh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m41.53 21.371l-15.5-14.24a3 3 0 0 0-4.06 0l-15.5 14.24a3 3 0 0 0-.97 2.21v16.08a2 2 0 0 0 2 2h33a2 2 0 0 0 2-2V23.58a3 3 0 0 0-.97-2.21");
}

.zx6m5o8ht {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.5 41.501v-24h13v4.5h-9v4h9v4h-9v3.5h9v4h-9");
}
</style><path class="cse74kbrh"/><path class="zx6m5o8ht"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:esphome"} {...others} />);
}

export default Component;
