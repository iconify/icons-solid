import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tvm5rd0la.css';
import '../../css/r/r7m6a0bys.css';
import '../../css/s/so3e_7sba.css';
import '../../css/v/v1smd9dec.css';
import '../../css/t/twnryif_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="tvm5rd0la wm-shadow"/><path class="r7m6a0bys wm-shadow"/><path class="so3e_7sba"/><path class="v1smd9dec"/><path class="twnryif_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chili"} {...others} />);
}

export default Component;
