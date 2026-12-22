import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e3dypgbne {
  stroke-opacity: 0.4;
  d: path("M12 18H6a2 2 0 0 1-2-2v-3.056a4 4 0 0 1 .422-1.789L5 10a3.62 3.62 0 0 1 3.236-2h7.528c1.37 0 2.623.774 3.236 2l.578 1.155a4 4 0 0 1 .422 1.79V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 12h18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ymy1k3bga {
  d: path("M11 8V6h2v2m-2 0h2M7 5h1m8 0h1M8 15h.01M16 15h.01");
}
</style><g class="nrj6p8qat"><path class="e3dypgbne"/><path class="ymy1k3bga"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:police-car-duocolor-round"} {...others} />);
}

export default Component;
