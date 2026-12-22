import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.c2f4mtbse {
  stroke-opacity: 0.4;
  d: path("M12 6a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3Zm-7 9h4v4m0-4l-6 6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zpdlizq1i {
  d: path("M3 6a3 3 0 0 1 3-3m15 15a3 3 0 0 1-3 3");
}
</style><g class="nrj6p8qat"><path class="c2f4mtbse"/><path class="zpdlizq1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:square-dashed-square-top-right-arrow-up-right-duocolor-round"} {...others} />);
}

export default Component;
