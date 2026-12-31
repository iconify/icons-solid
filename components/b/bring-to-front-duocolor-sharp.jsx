import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nqgpzcc1x {
  d: path("M10 4V3H3v7h1m16 4h1v7h-7v-1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.td_zdjspi {
  stroke-opacity: 0.4;
  d: path("M8 8h8v8H8Z");
}
</style><g class="nrj6p8qat"><path class="td_zdjspi"/><path class="nqgpzcc1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:bring-to-front-duocolor-sharp"} {...others} />);
}

export default Component;
