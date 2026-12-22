import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.idiw_qb-j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 21H3V3h6v8a4 4 0 0 0 4 4Zm8-18v5h-5l-3 3V3Z");
}

.rpcyi5b-m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3H3v18h10v-6m4-7h-1l-3 3V3h8v5z");
}
</style><g class="ft5dv1b6b"><path class="idiw_qb-j"/><path class="rpcyi5b-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mobile-chat-corner-top-right-duotone-sharp"} {...others} />);
}

export default Component;
