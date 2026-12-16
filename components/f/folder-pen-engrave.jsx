import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cc46ypban.css';
import '../../css/x/xzvv5ocpg.css';
import '../../css/j/jrnfr_b0f.css';
import '../../css/q/q3rc1srvw.css';
import '../../css/s/sava3rbel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="cc46ypban wm-k"/><path class="wm-s xzvv5ocpg"/><path class="jrnfr_b0f wm-shadow"/><path class="q3rc1srvw wm-k"/><path class="sava3rbel wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-pen-engrave"} {...others} />);
}

export default Component;
