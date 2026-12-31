import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.dsv1i2bmh {
  stroke-opacity: 0.4;
  d: path("M10 10L6 10C3.7909 10 2 11.7909 2 14L2 20");
}

.euq10ub8w {
  stroke-opacity: 0.4;
  d: path("M16 4L22 10L18.8284 13.1716M22 10L15.6569 10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dsv1i2bmh"/><path class="ayo73pbzj"/><path class="euq10ub8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:forward-off-two-tone"} {...others} />);
}

export default Component;
