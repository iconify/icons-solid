import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ik4hg9a3l {
  fill: currentColor;
  d: path("M8.535 2h6.93L12 7.197ZM13 9.303l4.387-6.58l2.168 1.445c.22.147.374.376.426.636l2 10a1 1 0 0 1-.738 1.166L18 16.781V21a1 1 0 0 1-1 1h-4Zm-6.387-6.58L11 9.303V22H7a1 1 0 0 1-1-1v-4.219l-3.243-.811a1 1 0 0 1-.738-1.166l2-10c.052-.26.206-.489.426-.636Z");
}
</style><path class="ik4hg9a3l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:jacket-fill-sharp"} {...others} />);
}

export default Component;
