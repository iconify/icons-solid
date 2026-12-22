import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f_47s98zh {
  stroke-opacity: 0.4;
  d: path("m12 17l-4 4m4-4l4 4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zx_dyif2z {
  d: path("M13 3H5v14h14V9m-6-6l6 6m-6-6v6h6");
}
</style><g class="nrj6p8qat"><path class="f_47s98zh"/><path class="zx_dyif2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-presentation-duocolor-sharp"} {...others} />);
}

export default Component;
