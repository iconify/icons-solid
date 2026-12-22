import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.c6q2e2bgp {
  d: path("m14 7l4.293 4.293c.26.26.076.707-.293.707h-3l5.293 5.293c.26.26.076.707-.293.707H4a.414.414 0 0 1-.293-.707L9 12H6a.414.414 0 0 1-.293-.707L10 7H8a.35.35 0 0 1-.22-.625L11.376 3.5a1 1 0 0 1 1.25 0l3.594 2.875A.35.35 0 0 1 16 7z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oe7_vcbri {
  stroke-opacity: 0.4;
  d: path("M12 18v3");
}
</style><g class="nrj6p8qat"><path class="oe7_vcbri"/><path class="c6q2e2bgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tree-pine-duocolor"} {...others} />);
}

export default Component;
