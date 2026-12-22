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

.osfl_dbub {
  d: path("M12 6h5a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5z");
}

.x0dlmwjpm {
  stroke-opacity: 0.4;
  d: path("m11.496 10.132l3.5 2a1 1 0 0 1 0 1.736l-3.5 2A1 1 0 0 1 10 15v-4a1 1 0 0 1 1.496-.868");
}
</style><g class="nrj6p8qat"><path class="x0dlmwjpm"/><path class="osfl_dbub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-play-duocolor-round"} {...others} />);
}

export default Component;
