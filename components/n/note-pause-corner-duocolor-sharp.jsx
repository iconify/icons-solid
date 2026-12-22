import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hgf7n6bvb {
  d: path("M12 20H4V4h16v7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sdo46rbxu {
  stroke-opacity: 0.4;
  d: path("M16 15v6m4-6v6");
}
</style><g class="nrj6p8qat"><path class="sdo46rbxu"/><path class="hgf7n6bvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:note-pause-corner-duocolor-sharp"} {...others} />);
}

export default Component;
