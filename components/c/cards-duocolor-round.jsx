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

.tt4s_hbzg {
  d: path("M3 12a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z");
}

.ulsc3nbyp {
  stroke-opacity: 0.4;
  d: path("M11.413 4a4 4 0 0 1 3.43-.922l2.941.588a4 4 0 0 1 3.138 4.707l-.98 4.903A4 4 0 0 1 18 15.966");
}
</style><g class="nrj6p8qat"><path class="ulsc3nbyp"/><path class="tt4s_hbzg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cards-duocolor-round"} {...others} />);
}

export default Component;
