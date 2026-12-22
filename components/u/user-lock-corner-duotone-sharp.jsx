import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.y27l87bro {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.309-5.54M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}

.zfko69b7v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-2 10v4H3a6.002 6.002 0 0 1 8.303-5.542v.001A4 4 0 0 0 11 17");
}
</style><g class="ft5dv1b6b"><path class="zfko69b7v"/><path class="y27l87bro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:user-lock-corner-duotone-sharp"} {...others} />);
}

export default Component;
