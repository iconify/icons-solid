import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.qk2x_4bmc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m18.783 30.807l5.373-5.059l.23-.477l.229-.476V23.31l-.228-.476l-.228-.477l-5.433-5.112l-5.434-5.111H4.5l6.312 5.932L17.123 24l-6.312 5.933L4.5 35.865h8.91zM43.5 32.952v-2.913H26.649v5.826H43.5z");
}
</style><path class="qk2x_4bmc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:textlog"} {...others} />);
}

export default Component;
