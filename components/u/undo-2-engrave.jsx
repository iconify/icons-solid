import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qdzyk3vjf.css';
import '../../css/h/h1-te9bba.css';
import '../../css/w/wearzwbng.css';
import '../../css/c/clgc6ubkd.css';
import '../../css/d/dm7a_cc_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qdzyk3vjf wm-k"/><path class="h1-te9bba wm-a"/><path class="wearzwbng wm-shadow"/><path class="clgc6ubkd wm-k"/><path class="dm7a_cc_g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:undo-2-engrave"} {...others} />);
}

export default Component;
