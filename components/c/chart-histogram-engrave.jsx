import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l9o74obxp.css';
import '../../css/i/ij3djtbus.css';
import '../../css/e/e2vu4l5ay.css';
import '../../css/c/cw36_6mco.css';
import '../../css/s/st1o7jbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="l9o74obxp wm-k"/><path class="ij3djtbus wm-a"/><path class="e2vu4l5ay wm-shadow"/><path class="cw36_6mco wm-a"/><path class="st1o7jbzr wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-histogram-engrave"} {...others} />);
}

export default Component;
