import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.l5q2kl_nc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19 12l-7-7a7 7 0 0 1 7 7M7.05 7.05l9.9 9.9a7 7 0 0 1-9.9 0a7 7 0 0 1 0-9.9");
}

.vumqkoegj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16.95 16.95a7 7 0 1 1-9.9-9.9M12 5a7 7 0 0 1 7 7m-7-9v2m0 14v2m-9-9h2m14 0h2M2 2l20 20");
}
</style><g class="ft5dv1b6b"><path class="l5q2kl_nc"/><path class="vumqkoegj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:locate-off-duotone-sharp"} {...others} />);
}

export default Component;
