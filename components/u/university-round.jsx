import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.dtarm2m-p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m20 6l-7.298 2.737a2 2 0 0 1-1.404 0L4 6l7.298-2.737a2 2 0 0 1 1.404 0zM3 21h18M20 6v3M6 12v5m4-5v5m4-5v5m4-5v5");
}
</style><path class="dtarm2m-p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:university-round"} {...others} />);
}

export default Component;
