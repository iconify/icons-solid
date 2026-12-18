import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/d/d8dv1fbrv.css';
import '../../css/t/t-lxayi6z.css';
import '../../css/t/ty-s8073h.css';
import '../../css/l/l20s7_t5o.css';
import '../../css/h/htup0e7jo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGST8opbid" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="d8dv1fbrv"/></mask><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVGST8opbid)"><path class="t-lxayi6z"/></g><g mask="url(#SVGST8opbid)"><path class="ty-s8073h"/></g><g mask="url(#SVGST8opbid)"><path class="l20s7_t5o"/></g><g mask="url(#SVG4cLVzcXH)"><path class="htup0e7jo"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-scan"} {...others} />);
}

export default Component;
