import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.pt4-i-bwa {
  fill: currentColor;
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m1 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m4.53 13H6a4 4 0 0 1 0-8h6.344a1 1 0 0 1 1 1v.923c.024.312-.1.618-.335.826a3.006 3.006 0 0 0-.613 3.752A.997.997 0 0 1 11.53 21M19 19v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2ZM8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0");
}
</style><path class="pt4-i-bwa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:server-plus-corner-fill-round"} {...others} />);
}

export default Component;
