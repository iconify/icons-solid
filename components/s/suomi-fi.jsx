import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.typpdebgf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.526 14.237h8.737V5.5H9.359a2.833 2.833 0 0 0-2.833 2.833zM7.942 42.5h5.905c.782 0 1.416-.634 1.416-1.416v-18.11H6.526v18.11c0 .782.634 1.416 1.416 1.416M24 22.974v8.737h16.058c.782 0 1.416-.634 1.416-1.416v-7.32zM24 5.5v8.737h17.474v-7.32c0-.783-.634-1.417-1.416-1.417z");
}
</style><path class="typpdebgf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:suomi-fi"} {...others} />);
}

export default Component;
