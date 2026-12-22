import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fg7m4bb1u {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 21l7-14m3 14L6 7M3 21h18M18 3l3 5h-1l1 7h-6l1-7h-1zm0 12v6");
}

.ft5dv1b6b {
  fill: none;
}

.gachrx_un {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18 3l3 5h-1l1 7h-6l1-7h-1ZM8 11l5 10H3Z");
}
</style><g class="ft5dv1b6b"><path class="gachrx_un"/><path class="fg7m4bb1u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tent-tree-duotone-sharp"} {...others} />);
}

export default Component;
