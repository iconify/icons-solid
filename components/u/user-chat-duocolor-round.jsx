import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s6_42ubhd {
  stroke-opacity: 0.4;
  d: path("M17 9h-1l-2 2V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2z");
}

.vk2n5516c {
  d: path("M5 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0M3 21c0-2.21 2.239-4 5-4s5 1.79 5 4");
}
</style><g class="nrj6p8qat"><path class="s6_42ubhd"/><path class="vk2n5516c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:user-chat-duocolor-round"} {...others} />);
}

export default Component;
