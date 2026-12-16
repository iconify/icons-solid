import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.fv79bdxus {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.211 22.5a3.99 3.99 0 0 0-3.71-2.5h-9a3.99 3.99 0 0 0-4 4a3.99 3.99 0 0 0 4 4h9a3.99 3.99 0 0 0 3.71-2.5m3.578-3a3.99 3.99 0 0 1 3.71-2.5h9a3.99 3.99 0 0 1 4 4a3.99 3.99 0 0 1-4 4h-9a3.99 3.99 0 0 1-3.71-2.5M15.5 24h17");
}
</style><path class="fv79bdxus"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:yourls"} {...others} />);
}

export default Component;
