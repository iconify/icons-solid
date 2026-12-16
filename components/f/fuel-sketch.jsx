import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/n0px1jghf.css';
import '../../css/f/fdv_z-xvp.css';
import '../../css/f/fm9u7-buk.css';
import '../../css/o/o_mr_lbvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="n0px1jghf"/><path class="fdv_z-xvp wm-k"/><path class="fm9u7-buk wm-k"/><path class="o_mr_lbvo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fuel-sketch"} {...others} />);
}

export default Component;
