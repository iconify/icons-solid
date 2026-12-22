import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.n6j5o0b2w {
  fill: currentColor;
  d: path("M20 12h-5a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25A3 3 0 0 1 21 10.908V11a1 1 0 0 1-1 1m1.707 3.707l-6 6a.999.999 0 1 1-1.414-1.414l6-6a.999.999 0 1 1 1.414 1.414M15 14h.01a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2m6 8h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2");
}
</style><path class="n6j5o0b2w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-percent-corner-fill"} {...others} />);
}

export default Component;
