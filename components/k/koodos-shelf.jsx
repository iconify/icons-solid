import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.tu_dpuxbq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 42.364h31.084a4.475 4.475 0 0 0 4.475-4.475V19.255a4.475 4.475 0 0 0-4.475-4.476H23.292a4.61 4.61 0 0 0 0 9.22h1.416a4.61 4.61 0 0 1 0 9.22H11.416a4.475 4.475 0 0 1-4.475-4.474V10.111a4.475 4.475 0 0 1 4.475-4.475H42.5");
}
</style><path class="tu_dpuxbq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:koodos-shelf"} {...others} />);
}

export default Component;
