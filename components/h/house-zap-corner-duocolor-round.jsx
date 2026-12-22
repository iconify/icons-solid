import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a97v7vbxr {
  d: path("M12.537 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4.04 4.04 0 0 1 1.217 1.927");
}

.nrj6p8qat {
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
</style><g class="nrj6p8qat"><path class="snvsslg2b"/><path class="a97v7vbxr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-zap-corner-duocolor-round"} {...others} />);
}

export default Component;
