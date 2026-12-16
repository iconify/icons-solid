import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.c7gt892vw {
  cx: 12.255px;
  cy: 38.681px;
  r: 4.82px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.fv6ilfyar {
  cx: 35.715px;
  cy: 32.211px;
  r: 4.82px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ncx-h5bps {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.065 19.57a2.16 2.16 0 0 1 1.75-2.13l19.17-3.75a2.16 2.16 0 0 1 2.58 2.12m-.03-2.159v18.56m-23.47-13.96v20.43");
}

.wvd-isb7q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.065 18.25v-7.83a2.16 2.16 0 0 1 1.75-2.13l19.17-3.75a2.16 2.16 0 0 1 2.58 2.13v7");
}
</style><path class="wvd-isb7q"/><path class="ncx-h5bps"/><circle class="c7gt892vw"/><circle class="fv6ilfyar"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:apple-music"} {...others} />);
}

export default Component;
