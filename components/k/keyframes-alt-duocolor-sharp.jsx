import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fzq6rg7ij {
  stroke-opacity: 0.4;
  d: path("m12 8l4 4l-4 4m6-8l4 4l-4 4");
}

.j_rwgi78l {
  d: path("m8 10l2 2l-4 4l-4-4l4-4z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="fzq6rg7ij"/><path class="j_rwgi78l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:keyframes-alt-duocolor-sharp"} {...others} />);
}

export default Component;
