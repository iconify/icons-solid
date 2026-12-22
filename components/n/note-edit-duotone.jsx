import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.amkgh5bfk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m9 12l8.293-8.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L12 15H9Z");
}

.ft5dv1b6b {
  fill: none;
}

.ht7xo654w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M9 15v-3l8.293-8.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L12 15zm6-9l3 3");
}
</style><g class="ft5dv1b6b"><path class="amkgh5bfk"/><path class="ht7xo654w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:note-edit-duotone"} {...others} />);
}

export default Component;
