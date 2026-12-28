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

.w__7-8b-w {
  d: path("M12 3L12 14M8 10L12 14L16 10M14 19L16 21L20 17");
}

.wvbxfgbwo {
  stroke-opacity: 0.4;
  d: path("M4 18L4 19C4 20.1046 4.8954 21 6 21L10 21");
}
</style><g class="nrj6p8qat"><path class="wvbxfgbwo"/><path class="w__7-8b-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:download-check-duotone"} {...others} />);
}

export default Component;
