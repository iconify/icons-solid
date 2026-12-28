import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fcjlz40ih {
  stroke-opacity: 0.4;
  d: path("M2 22L6 2M22 22L18 2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pz68wlbyi {
  d: path("M7.2 20L7.9 13M12 20L12 13M16.8 20L16.1 13M12 2L12 7");
}
</style><g class="nrj6p8qat"><path class="fcjlz40ih"/><path class="pz68wlbyi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:crosswalk-two-tone"} {...others} />);
}

export default Component;
