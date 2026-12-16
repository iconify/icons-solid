import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/okuzz3tjw.css';
import '../../css/k/kkjdlbmqh.css';
import '../../css/x/x961-bcjm.css';
import '../../css/h/hpr_6k1zk.css';
import '../../css/y/ylgwx7pvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="okuzz3tjw"/><path class="kkjdlbmqh"/><path class="wm-shine x961-bcjm"/><path class="hpr_6k1zk wm-k"/><path class="wm-a ylgwx7pvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:crosshair"} {...others} />);
}

export default Component;
