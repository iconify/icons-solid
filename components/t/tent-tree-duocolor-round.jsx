import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fn7uboyfs {
  d: path("m3 21l7-14m3 14L6 7M3 21h18");
}

.g-n467r8r {
  stroke-opacity: 0.4;
  d: path("m20 8l.717 5.02A1.735 1.735 0 0 1 19 15h-2a1.735 1.735 0 0 1-1.717-1.98L16 8a.566.566 0 0 1-.486-.857l1.457-2.428a1.2 1.2 0 0 1 2.058 0l1.456 2.428A.566.566 0 0 1 20 8m-2 7v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="g-n467r8r"/><path class="fn7uboyfs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tent-tree-duocolor-round"} {...others} />);
}

export default Component;
