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

.qsrmafban {
  stroke-opacity: 0.4;
  d: path("M12 10c0 5.33 5 5.33 5 0");
}

.x4p8ewb-p {
  d: path("m3 10l12-6a6 6 0 0 1 6 6v10h-9a3 3 0 0 0-6 0H3zm0 0h18");
}
</style><g class="nrj6p8qat"><path class="qsrmafban"/><path class="x4p8ewb-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cheese-duocolor-sharp"} {...others} />);
}

export default Component;
