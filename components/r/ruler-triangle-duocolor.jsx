import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.k_2oazb8l {
  stroke-opacity: 0.4;
  d: path("M3 9h2m-2 4h4m-4 4h2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t3s-91act {
  d: path("m12 11l9.293 9.293c.26.26.076.707-.293.707H5a2 2 0 0 1-2-2V3c0-.369.446-.554.707-.293z");
}
</style><g class="nrj6p8qat"><path class="k_2oazb8l"/><path class="t3s-91act"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-triangle-duocolor"} {...others} />);
}

export default Component;
