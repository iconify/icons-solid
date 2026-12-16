import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yf2ffx51d.css';
import '../../css/s/s9z1ebcsj.css';
import '../../css/v/vbmuvtb-q.css';
import '../../css/x/xlp0phbso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="yf2ffx51d"/><path class="s9z1ebcsj wm-a"/><path class="vbmuvtb-q wm-k"/><path class="wm-a xlp0phbso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pear-sketch"} {...others} />);
}

export default Component;
