import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ka6uhjbkg {
  d: path("M3 9h18M4 9a8.062 8.062 0 0 0 16 0M8 3v2m4-2v2m4-2v2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.udm9egb-r {
  stroke-opacity: 0.4;
  d: path("m8 15l-2 6m10-6l2 6");
}
</style><g class="nrj6p8qat"><path class="udm9egb-r"/><path class="ka6uhjbkg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:grill-duocolor-sharp"} {...others} />);
}

export default Component;
