import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hgeqxrbrs {
  stroke-opacity: 0.4;
  d: path("M4 9h16M4 10h16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uq0ouh6yu {
  d: path("M3 8h8l-1.621 6.485A2 2 0 0 1 7.439 16H5.765a2 2 0 0 1-1.985-1.752zm18 0h-8l1.621 6.485A2 2 0 0 0 16.561 16h1.673a2 2 0 0 0 1.985-1.752zM11 8h2");
}
</style><g class="nrj6p8qat"><path class="hgeqxrbrs"/><path class="uq0ouh6yu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:sunglasses-duocolor"} {...others} />);
}

export default Component;
