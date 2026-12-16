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

.ekvfup39w {
  cx: 24px;
  cy: 24px;
  r: 16.677px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.qe0eksnrm {
  cx: 30.133px;
  cy: 24.58px;
  r: 3.515px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.qws-xwe9a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.653 29.992s.897 1.29 2.347 1.29s2.347-1.29 2.347-1.29");
}

.ylmsvdbzw {
  cx: 17.867px;
  cy: 24.58px;
  r: 3.515px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="cpk0fnbgt"/><circle class="qe0eksnrm"/><circle class="ekvfup39w"/><circle class="ylmsvdbzw"/><path class="qws-xwe9a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:play-maker"} {...others} />);
}

export default Component;
