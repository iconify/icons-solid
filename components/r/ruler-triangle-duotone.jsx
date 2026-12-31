import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.l332mhbns {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21.293 20.293A.415.415 0 0 1 21 21H5a2 2 0 0 1-2-2V3a.414.414 0 0 1 .707-.293Z");
}

.qbv51kbtp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 11l9.293 9.293c.26.26.076.707-.293.707H5a2 2 0 0 1-2-2V3c0-.369.446-.554.707-.293zM3 9h2m-2 4h4m-4 4h2");
}
</style><g class="ft5dv1b6b"><path class="l332mhbns"/><path class="qbv51kbtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ruler-triangle-duotone"} {...others} />);
}

export default Component;
