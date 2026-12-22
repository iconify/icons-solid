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

.oknyk4ths {
  stroke-opacity: 0.4;
  d: path("m18 5l3 3l-3 3");
}

.sey94sufy {
  d: path("M3 20h5v-6h6V8h7");
}
</style><g class="nrj6p8qat"><path class="oknyk4ths"/><path class="sey94sufy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:rollout-duocolor-sharp"} {...others} />);
}

export default Component;
