import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.jyijcqcwx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.759 6.449a.95.95 0 0 1 .949-.949h3.51c6.811 0 12.333 4.99 12.333 11.147S36.03 27.795 29.218 27.795h-3.51a.95.95 0 0 1-.949-.949zm0 25.217a.76.76 0 0 1 1.205-.608L39.92 41.295a.664.664 0 0 1-.399 1.205H25.613a.854.854 0 0 1-.854-.854z");
}

.xau0mdt6v {
  width: 11.574px;
  height: 37px;
  x: 6.449px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.949px;
  ry: 0.949px;
}
</style><rect class="xau0mdt6v"/><path class="jyijcqcwx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:rapid-pass"} {...others} />);
}

export default Component;
