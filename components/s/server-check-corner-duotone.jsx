import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fiprm_bfo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-.873 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7.355M7 7zm0 10zm8 1l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.l13cjec2b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2m-8.645 9a3.99 3.99 0 0 0-1.228 4.021V20H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7.355Z");
}
</style><g class="ft5dv1b6b"><path class="l13cjec2b"/><path class="fiprm_bfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:server-check-corner-duotone"} {...others} />);
}

export default Component;
