import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t_6t_vekd.css';
import '../../css/k/kfw-q6bxh.css';
import '../../css/l/lneomjb0u.css';
import '../../css/h/h8kxcsjqy.css';
import '../../css/g/g8fb0scui.css';
import '../../css/t/tvax7rbba.css';
import '../../css/b/bd2ta-ytr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="t_6t_vekd wm-k"/><path class="kfw-q6bxh wm-a"/><path class="lneomjb0u wm-s"/><path class="h8kxcsjqy wm-shadow"/><path class="g8fb0scui wm-k"/><path class="tvax7rbba wm-a"/><path class="bd2ta-ytr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:spray-can-engrave"} {...others} />);
}

export default Component;
