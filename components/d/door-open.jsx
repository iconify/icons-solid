import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/po8mpjbfx.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/j/jw__o66zt.css';
import '../../css/w/wxcanm_sg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="po8mpjbfx"/><path class="xc-pvggcc"/><path class="jw__o66zt"/><path class="wxcanm_sg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:door-open"} {...others} />);
}

export default Component;
