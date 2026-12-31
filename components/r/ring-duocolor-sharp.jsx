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

.vn82fk1sf {
  stroke-opacity: 0.4;
  d: path("M9 3h6l2 2l-5 4l-5-4z");
}

.xsd4depsm {
  d: path("M6 15a6 6 0 1 0 12 0a6 6 0 0 0-12 0");
}
</style><g class="nrj6p8qat"><path class="vn82fk1sf"/><path class="xsd4depsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:ring-duocolor-sharp"} {...others} />);
}

export default Component;
