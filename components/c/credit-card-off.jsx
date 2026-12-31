import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.w92thlbdn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19.823 18.823c-.25.114-.53.177-.823.177H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1m6 0h7a2 2 0 0 1 2 2v7M3 9h7m6 0h5M7 15h4M3 2l19 19");
}
</style><path class="w92thlbdn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-off"} {...others} />);
}

export default Component;
