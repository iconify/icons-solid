import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.j7vxs5bbp {
  stroke-opacity: 0.4;
  d: path("M2 20c.5.5 1 1 2 1c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2c1 0 1.5-.5 2-1M12 9h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pha_mlbmv {
  d: path("m4 17l-1-5h18l-1 5M5 12V8a2 2 0 0 1 2-2h6.382a1 1 0 0 1 .894.553L17 12M7 6V3");
}
</style><g class="nrj6p8qat"><path class="j7vxs5bbp"/><path class="pha_mlbmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:yacht-duocolor-round"} {...others} />);
}

export default Component;
