import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bssb6abqx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18 7l1.717 12.02A1.734 1.734 0 0 1 18 21h-2.396a2 2 0 0 1-1.952-1.566L12 12l-1.652 7.434A2 2 0 0 1 8.396 21H6a1.732 1.732 0 0 1-1.717-1.98L6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z");
}

.ft5dv1b6b {
  fill: none;
}

.p28dg-blb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m18 7l1.717 12.02A1.735 1.735 0 0 1 18 21h-2.396a2 2 0 0 1-1.952-1.566L12 12l-1.652 7.434A2 2 0 0 1 8.396 21H6a1.735 1.735 0 0 1-1.717-1.98L6 7m0 0V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2M6 7h12");
}
</style><g class="ft5dv1b6b"><path class="bssb6abqx"/><path class="p28dg-blb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pants-duotone-round"} {...others} />);
}

export default Component;
