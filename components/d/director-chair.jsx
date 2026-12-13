import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.yvgav4fcq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 13L5 5C5 3.8954 5.8954 3 7 3L17 3C18.1046 3 19 3.8954 19 5L19 13M5 7L19 7M3 13L21 13M6 13L18 21M18 13L6 21");
}
</style><path class="yvgav4fcq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:director-chair"} {...others} />);
}

export default Component;
