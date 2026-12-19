import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/arkmrow5g.css';
import '../../css/w/wcu83dbud.css';
import '../../css/v/vnptxpimu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="arkmrow5g"/><path class="wcu83dbud"/><path class="vnptxpimu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-top-bulk"} {...others} />);
}

export default Component;
