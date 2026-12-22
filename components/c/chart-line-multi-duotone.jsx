import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.asj_8kiwe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m7 10l2.773-2.773a2 2 0 0 1 2.615-.186l1.224.918a2 2 0 0 0 2.615-.186L21 3M3 4v14a2 2 0 0 0 2 2h16M7 16l3.011-2.258a2 2 0 0 1 2.095-.19l1.724.863a2 2 0 0 0 2.175-.252L21 10");
}
</style><path class="asj_8kiwe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chart-line-multi-duotone"} {...others} />);
}

export default Component;
