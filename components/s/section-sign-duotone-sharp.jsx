import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.oq7srhabw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16 6c0-1.657-1.79-3-4-3S8 4.343 8 6c0 4 8 2 8 6m-8 6c0 1.657 1.79 3 4 3s4-1.343 4-3c0-4-8-2-8-6m0 0c0-1.657 1.79-3 4-3m4 3c0 1.657-1.79 3-4 3");
}
</style><path class="oq7srhabw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:section-sign-duotone-sharp"} {...others} />);
}

export default Component;
