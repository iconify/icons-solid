import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.mjs_0_bsk {
  d: path("M3 8h11v13H3Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rk7i5qwxk {
  stroke-opacity: 0.4;
  d: path("M10.214 3L21 5.157l-2.55 12.748");
}
</style><g class="nrj6p8qat"><path class="rk7i5qwxk"/><path class="mjs_0_bsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cards-duocolor-sharp"} {...others} />);
}

export default Component;
