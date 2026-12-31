import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.h_-9-sbfh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.955 5.801a6.5 6.5 0 0 0-7.584 9.449C7.171 16.636 4.6 19.4 3 21m7.045-2.801a6.5 6.5 0 0 0 7.584-9.449C16.829 7.364 19.4 4.6 21 3M9.737 14.263L21 3");
}
</style><path class="h_-9-sbfh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:grok-duotone-sharp"} {...others} />);
}

export default Component;
