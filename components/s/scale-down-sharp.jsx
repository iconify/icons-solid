import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.i7j49tapi {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 11L13 11L13 21L3 21L3 11ZM21.2929 2.7071L16.1464 7.8536M16 3L16 8L21 8M3 7L3 3L7 3M9 3L13 3M21 11L21 15M21 17L21 21L17 21");
}
</style><path class="i7j49tapi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:scale-down-sharp"} {...others} />);
}

export default Component;
