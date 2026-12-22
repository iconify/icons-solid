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

.qu843wthf {
  stroke-opacity: 0.4;
  d: path("M12 18H6a2 2 0 0 1-2-2v-3.528a2 2 0 0 1 .211-.894l1.236-2.472A2 2 0 0 1 7.237 8h9.527a2 2 0 0 1 1.789 1.106l1.236 2.472a2 2 0 0 1 .211.894V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 12h18");
}

.ymy1k3bga {
  d: path("M11 8V6h2v2m-2 0h2M7 5h1m8 0h1M8 15h.01M16 15h.01");
}
</style><g class="nrj6p8qat"><path class="qu843wthf"/><path class="ymy1k3bga"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:police-car-duocolor"} {...others} />);
}

export default Component;
