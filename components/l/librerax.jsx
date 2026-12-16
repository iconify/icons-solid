import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.krhasacwv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 8.074a27.2 27.2 0 0 1 8.785 0A27.2 27.2 0 0 1 24 11.678v27.37a27.2 27.2 0 0 0-8.025-3.267A27.3 27.3 0 0 0 5.5 35.443zm37 0a27.2 27.2 0 0 0-8.785 0A27.2 27.2 0 0 0 24 11.678v27.37a27.2 27.2 0 0 1 8.026-3.267a27.3 27.3 0 0 1 10.474-.338z");
}
</style><path class="krhasacwv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:librerax"} {...others} />);
}

export default Component;
