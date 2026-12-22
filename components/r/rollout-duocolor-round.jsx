import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cdgl3z-ap {
  d: path("M3 20h3a2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2h5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oknyk4ths {
  stroke-opacity: 0.4;
  d: path("m18 5l3 3l-3 3");
}
</style><g class="nrj6p8qat"><path class="oknyk4ths"/><path class="cdgl3z-ap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:rollout-duocolor-round"} {...others} />);
}

export default Component;
