import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.c4rlaobrq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 3h7v7c0 6.075-4.925 11-11 11H3v-7C3 7.925 7.925 3 14 3m0 0l7 7M3 14l7 7m-1-6l6-6m-6 3l3 3m0-6l3 3");
}

.ft5dv1b6b {
  fill: none;
}

.ig0dsccqq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 3v7c0 6.075-4.925 11-11 11H3v-7C3 7.925 7.925 3 14 3Z");
}
</style><g class="ft5dv1b6b"><path class="ig0dsccqq"/><path class="c4rlaobrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:american-football-duotone-sharp"} {...others} />);
}

export default Component;
