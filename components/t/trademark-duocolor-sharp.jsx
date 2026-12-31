import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e8tx7gb8f {
  stroke-opacity: 0.4;
  d: path("M13 16V8l4 4l4-4v8");
}

.ef1_6_uae {
  d: path("M3 8h6M6 8v8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="e8tx7gb8f"/><path class="ef1_6_uae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:trademark-duocolor-sharp"} {...others} />);
}

export default Component;
