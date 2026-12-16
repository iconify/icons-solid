import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/h4ne2wb5o.css';
import '../../css/f/fsjuxibhi.css';
import '../../css/u/uzn2ehbxw.css';
import '../../css/l/lg-8n1num.css';
import '../../css/s/s0oiepv6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="h4ne2wb5o wm-k"/><path class="fsjuxibhi wm-a"/><path class="uzn2ehbxw wm-shadow"/><path class="lg-8n1num wm-k"/><path class="s0oiepv6v wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:grid-3x3-engrave"} {...others} />);
}

export default Component;
