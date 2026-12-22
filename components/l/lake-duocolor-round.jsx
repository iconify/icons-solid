import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.lrx6hhxdu {
  d: path("M12 9H5c-.738 0-1.369-.631-1-1l4-4a1.414 1.414 0 0 1 2 0l2 2a1.414 1.414 0 0 0 2 0l1-1a1.414 1.414 0 0 1 2 0l3 3c.369.369-.262 1-1 1z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s_-h1sbcg {
  stroke-opacity: 0.4;
  d: path("M4 15c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2M4 21c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2");
}
</style><g class="nrj6p8qat"><path class="s_-h1sbcg"/><path class="lrx6hhxdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:lake-duocolor-round"} {...others} />);
}

export default Component;
