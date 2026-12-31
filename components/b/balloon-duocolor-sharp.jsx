import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ef_pjc1zq {
  d: path("M12 17c-4 0-6-4.5-6-8a6 6 0 1 1 12 0c0 3.5-2 8-6 8m0-11a3 3 0 0 1 3 3");
}

.g5debybwa {
  stroke-opacity: 0.4;
  d: path("M12 17c0 2-2 2-2 4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="g5debybwa"/><path class="ef_pjc1zq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:balloon-duocolor-sharp"} {...others} />);
}

export default Component;
