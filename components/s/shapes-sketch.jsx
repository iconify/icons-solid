import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/h6p607ikw.css';
import '../../css/z/zhjft9lnl.css';
import '../../css/p/pn2mdibhd.css';
import '../../css/e/eu810cmpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="h6p607ikw"/><path class="wm-k zhjft9lnl"/><path class="pn2mdibhd wm-k"/><path class="eu810cmpd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shapes-sketch"} {...others} />);
}

export default Component;
