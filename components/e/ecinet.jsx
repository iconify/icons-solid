import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.c0r2dobhw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5 26.28L21.72 9.56l4.56 4.56L9.56 30.84zm22.8-10.64L11.08 32.36l4.56 4.56L32.36 20.2zm6.08 6.08L17.16 38.44L21.72 43l16.72-16.72zM27.8 5c1.68 0 3.04 1.36 3.04 3.04s-1.36 3.04-3.04 3.04s-3.04-1.36-3.04-3.04S26.12 5 27.8 5m6.08 6.08c1.68 0 3.04 1.36 3.04 3.04s-1.36 3.04-3.04 3.04s-3.04-1.36-3.04-3.04s1.36-3.04 3.04-3.04m6.08 6.08c1.68 0 3.04 1.36 3.04 3.04s-1.36 3.04-3.04 3.04s-3.04-1.36-3.04-3.04s1.36-3.04 3.04-3.04");
}
</style><path class="c0r2dobhw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:ecinet"} {...others} />);
}

export default Component;
