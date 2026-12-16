import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.u0gckhwnu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.5 5.5h11c1.662 0 3 1.338 3 3v31c0 1.662-1.338 3-3 3h-11c-1.662 0-3-1.338-3-3v-31c0-1.662 1.338-3 3-3m20 0h11c1.662 0 3 1.338 3 3v11c0 1.662-1.338 3-3 3h-11c-1.662 0-3-1.338-3-3v-11c0-1.662 1.338-3 3-3m0 20h11c1.662 0 3 1.338 3 3v11c0 1.662-1.338 3-3 3h-11c-1.662 0-3-1.338-3-3v-11c0-1.662 1.338-3 3-3m9.75-15.75l-8.5 8.5m8.5-8.5v7.5m0-7.5h-7.5");
}
</style><path class="u0gckhwnu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:glance"} {...others} />);
}

export default Component;
