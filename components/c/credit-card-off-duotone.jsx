import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.tbmzlsb8b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.823 18.823c-.26.117-.538.177-.823.177H5a2.003 2.003 0 0 1-2-2V7a2.003 2.003 0 0 1 2-2h1ZM12 5h7a2.003 2.003 0 0 1 2 2v7Z");
}

.w6_da_bcy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19.823 18.823c-.25.114-.53.177-.823.177H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1m6 0h7a2 2 0 0 1 2 2v7M3 9h7m6 0h5M7 15h4M3 2l19 19");
}
</style><g class="ft5dv1b6b"><path class="tbmzlsb8b"/><path class="w6_da_bcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-off-duotone"} {...others} />);
}

export default Component;
