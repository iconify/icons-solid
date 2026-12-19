import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e96udszav.css';
import '../../css/j/j55plsb8f.css';
import '../../css/l/lchi3kbkh.css';
import '../../css/x/xje_yvb_p.css';
import '../../css/f/figdlbb9k.css';
import '../../css/l/lgvu2jb8c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e96udszav"/><path class="j55plsb8f"/><path class="lchi3kbkh"/><path class="xje_yvb_p"/><path class="figdlbb9k"/><path class="lgvu2jb8c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gps-outline"} {...others} />);
}

export default Component;
