import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qgwnkfc-h {
  stroke-opacity: 0.4;
  d: path("m15 6l-3-3l-3 3m3-3v8");
}

.ts4j05b2k {
  d: path("M3 13h5l2 2h4l2-2h5v8H3zm2-6l-2 6m16-6l2 6");
}
</style><g class="nrj6p8qat"><path class="qgwnkfc-h"/><path class="ts4j05b2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:inbox-upload-duocolor-sharp"} {...others} />);
}

export default Component;
