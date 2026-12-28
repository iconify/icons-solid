import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xea7aqb5w.css';
import '../../css/c/cra2tgsek.css';
import '../../css/z/z1e2aug7s.css';
import '../../css/u/u_90jfbfe.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xea7aqb5w"/><path class="cra2tgsek"/><path class="z1e2aug7s"/><path class="u_90jfbfe"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:history-ai"} {...others} />);
}

export default Component;
