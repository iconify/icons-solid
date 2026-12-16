import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.bciwsbclk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 5.5v37H18v-37zm14.5 0h15.5l7 7v8L39 24l3.5 3.5v8l-7 7H20");
}

.n9izhqbof {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20 5.5v7h9.5v8H20v7h9.5v8H20v7");
}
</style><path class="bciwsbclk"/><path class="n9izhqbof"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:borg"} {...others} />);
}

export default Component;
