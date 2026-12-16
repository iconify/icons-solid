import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.mcrjhxb5u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.5 24c0 5.799-4.701 10.5-10.5 10.5S13.5 29.799 13.5 24S18.201 13.5 24 13.5S34.5 18.201 34.5 24");
}

.ppsymcsee {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5c11.874 0 21.5 9.626 21.5 21.5S35.874 45.5 24 45.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5");
}

.vayq5mbfu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.5 24a16.75 16.75 0 0 1-10.07 15.36a16.75 16.75 0 0 1-18.1-3.111");
}
</style><path class="ppsymcsee"/><path class="mcrjhxb5u"/><path class="vayq5mbfu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:bind9"} {...others} />);
}

export default Component;
