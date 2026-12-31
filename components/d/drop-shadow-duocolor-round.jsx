import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.kp3bfnbjy {
  d: path("M3 7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zlk6q-bhu {
  stroke-opacity: 0.4;
  d: path("M17 7h2a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H9a2 2 0 0 1-2-2v-2m0 1h6a5 5 0 0 0 5-5V7M7 19h7a5 5 0 0 0 5-5V7M7.5 20H15a5 5 0 0 0 5-5V7.5");
}
</style><g class="nrj6p8qat"><path class="zlk6q-bhu"/><path class="kp3bfnbjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:drop-shadow-duocolor-round"} {...others} />);
}

export default Component;
