import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.lww0-6b1p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.108 24c3.049 0 5.612 2.931 5.612 5.98s-2.563 5.52-5.612 5.52H26.76v-23h6.348c3.049 0 5.612 2.471 5.612 5.52S36.157 24 33.108 24m0 0H26.76");
}

.o05-rgtwv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.28 12.5h3.68v9.2l6.9-9.2H24l-8.28 11.04L24 35.5h-4.14l-6.9-10.12V35.5H9.28z");
}
</style><path class="lww0-6b1p"/><rect class="j3s9ivbxi"/><path class="o05-rgtwv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:kanboard"} {...others} />);
}

export default Component;
