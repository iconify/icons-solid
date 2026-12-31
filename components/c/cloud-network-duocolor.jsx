import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.betv9sg0w {
  d: path("M8.667 11a2.667 2.667 0 0 1 0-5.333C10 1.667 16 2.333 16 7a2 2 0 1 1 0 4ZM4 20a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.hbjvf_msh {
  stroke-opacity: 0.4;
  d: path("M5 19v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2m-7-8v8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="hbjvf_msh"/><path class="betv9sg0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cloud-network-duocolor"} {...others} />);
}

export default Component;
