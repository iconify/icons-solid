import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f1usqnb8d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v12h6.127M20 11V8M4 8l2-4h12l2 4M4 8h16m1 7v3h-7m3-3l-3 3l3 3");
}

.ft5dv1b6b {
  fill: none;
}

.ypziembin {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 4h12l2 4H4Z");
}
</style><g class="ft5dv1b6b"><path class="ypziembin"/><path class="f1usqnb8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:package-return-corner-duotone-sharp"} {...others} />);
}

export default Component;
