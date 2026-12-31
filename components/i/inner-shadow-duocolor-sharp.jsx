import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.j_psw1y4g {
  d: path("M3 3h18v18H3Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zkzule0nq {
  stroke-opacity: 0.4;
  d: path("M21 4H4v17M21 5H5v16M21 6H6v15M21 7H7v14");
}
</style><g class="nrj6p8qat"><path class="zkzule0nq"/><path class="j_psw1y4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:inner-shadow-duocolor-sharp"} {...others} />);
}

export default Component;
