import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.ly9m9ib8h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.29 5.769h19.42m-4.86.001v16.15l12.957 15.474c1.606 1.917.242 4.837-2.259 4.837H8.451c-2.5 0-3.864-2.92-2.258-4.837L19.15 21.92V5.77");
}
</style><path class="ly9m9ib8h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:alchemist"} {...others} />);
}

export default Component;
