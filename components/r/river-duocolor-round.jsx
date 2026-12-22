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

.pudvhhbke {
  d: path("M4 3c1 1 2 3 2 5c0 3-3 5-3 8c0 2 1 4 2 5M19 3c1 1 2 3 2 5c0 3-3 5-3 8c0 2 1 4 2 5");
}

.y4dky3bfl {
  stroke-opacity: 0.4;
  d: path("M10 8q1.5 2 3 0t3 0m-8 8q1.5 2 3 0t3 0");
}
</style><g class="nrj6p8qat"><path class="y4dky3bfl"/><path class="pudvhhbke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:river-duocolor-round"} {...others} />);
}

export default Component;
