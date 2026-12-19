import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/we0auwbee.css';
import '../../css/n/no60orxcr.css';
import '../../css/v/vchqj1bxr.css';
import '../../css/w/wpc2glb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="we0auwbee"/><path class="no60orxcr"/><path class="vchqj1bxr"/><path class="wpc2glb0l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ui8-bold"} {...others} />);
}

export default Component;
