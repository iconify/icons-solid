import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wkzamabjy.css';
import '../../css/g/gfu6y5uzc.css';
import '../../css/l/ldnzbwgnc.css';
import '../../css/o/ocwslib9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wkzamabjy"/><path class="gfu6y5uzc wm-a"/><path class="ldnzbwgnc wm-k"/><path class="ocwslib9i wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:badge-help-sketch"} {...others} />);
}

export default Component;
