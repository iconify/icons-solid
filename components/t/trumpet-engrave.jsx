import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oipxxof_v.css';
import '../../css/j/jjay-ybkw.css';
import '../../css/r/r_x42rbjv.css';
import '../../css/i/ijejc5g-y.css';
import '../../css/w/wbkrq8luj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="oipxxof_v wm-k"/><path class="jjay-ybkw wm-a"/><path class="r_x42rbjv wm-shadow"/><path class="ijejc5g-y wm-k"/><path class="wbkrq8luj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trumpet-engrave"} {...others} />);
}

export default Component;
