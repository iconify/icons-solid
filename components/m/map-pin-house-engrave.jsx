import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fo_qfpbhi.css';
import '../../css/t/toaaljiww.css';
import '../../css/v/v2ukonb-w.css';
import '../../css/p/pp0j3ccai.css';
import '../../css/o/o5_813bpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fo_qfpbhi wm-k"/><path class="toaaljiww wm-shadow"/><path class="v2ukonb-w wm-k"/><path class="pp0j3ccai wm-a"/><path class="o5_813bpr wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:map-pin-house-engrave"} {...others} />);
}

export default Component;
