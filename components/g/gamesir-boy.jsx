import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.gq6-dc-_c {
  cx: 33px;
  cy: 24px;
  r: 3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.i6mzgivjk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m12 21l6 6m0-6l-6 6");
}

.jiiec7bec {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.49 34.5H15C9.183 34.5 4.5 29.817 4.5 24S9.183 13.5 15 13.5h13.18m4.33 0H33c5.817 0 10.5 4.683 10.5 10.5S38.817 34.5 33 34.5H19.82");
}
</style><path class="jiiec7bec"/><circle class="gq6-dc-_c"/><path class="i6mzgivjk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:gamesir-boy"} {...others} />);
}

export default Component;
