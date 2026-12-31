import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.zftsb52as {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3h.01M15 6h.01M18 9h.01m2.98 3H21m-3 3h.01M15 18h.01M12 21h.01M9 18h.01M6 15h.01M3 12h.01M6 9h.01M9 6h.01");
}
</style><path class="zftsb52as"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:diamond-dotted-duocolor-round"} {...others} />);
}

export default Component;
