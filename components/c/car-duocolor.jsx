import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.guglhac8i {
  stroke-opacity: 0.4;
  d: path("M8 14h.01M16 14h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pxdvuco5h {
  d: path("M12 18H6a2 2 0 0 1-2-2v-5.528a2 2 0 0 1 .211-.894l2.236-4.472A2 2 0 0 1 8.237 4h7.527a2 2 0 0 1 1.789 1.106l2.236 4.472a2 2 0 0 1 .211.894V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 10h18");
}
</style><g class="nrj6p8qat"><path class="guglhac8i"/><path class="pxdvuco5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:car-duocolor"} {...others} />);
}

export default Component;
