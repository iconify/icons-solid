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

.snvsslg2b {
  stroke-opacity: 0.4;
  d: path("m19 15l-3 3h4l-3 3");
}

.tj447xbsd {
  d: path("M13 3H5v18h7.537M19 11V9m-6-6l6 6m-6-6v6h6");
}
</style><g class="nrj6p8qat"><path class="snvsslg2b"/><path class="tj447xbsd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-zap-corner-duocolor-sharp"} {...others} />);
}

export default Component;
