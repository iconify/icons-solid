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

.qmum7ub0l {
  d: path("m3 9l2-6h14l2 6v12H3z");
}

.uicuicb5z {
  stroke-opacity: 0.4;
  d: path("M3 9h5l2 2h4l2-2h5M3 15h5l2 2h4l2-2h5");
}
</style><g class="nrj6p8qat"><path class="uicuicb5z"/><path class="qmum7ub0l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:inboxes-duocolor-sharp"} {...others} />);
}

export default Component;
