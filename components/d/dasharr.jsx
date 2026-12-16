import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.xfnxoibdp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M43.5 24c0 10.77-8.73 19.5-19.5 19.5S4.5 34.77 4.5 24S13.23 4.5 24 4.5S43.5 13.23 43.5 24");
}
</style><path class="xfnxoibdp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:dasharr"} {...others} />);
}

export default Component;
