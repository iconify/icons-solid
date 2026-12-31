import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a00t0_bws {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 19H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h12m-8 0v4M19 5c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3M3 2l19 19");
}

.ft5dv1b6b {
  fill: none;
}

.w2c9u7wri {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 19H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h12Z");
}
</style><g class="ft5dv1b6b"><path class="w2c9u7wri"/><path class="a00t0_bws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cigarette-off-duotone-round"} {...others} />);
}

export default Component;
