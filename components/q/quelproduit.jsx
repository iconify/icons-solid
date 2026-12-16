import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.s4at_rbja {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.495 5.301h8.09v37h-8.09zm12.485 0h7.147v37H17.98zm11.542 0h4.666v37h-4.666zm11.786 0v37");
}
</style><path class="s4at_rbja"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:quelproduit"} {...others} />);
}

export default Component;
