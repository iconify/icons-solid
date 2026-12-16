import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n88vbsbjg.css';
import '../../css/c/cwpkvghxu.css';
import '../../css/m/m_oxabb8d.css';
import '../../css/p/pf70twbhg.css';
import '../../css/v/v5ff83bdk.css';
import '../../css/g/gn_h-nhsr.css';
import '../../css/y/yl32r_55x.css';
import '../../css/x/xnc-728ig.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="n88vbsbjg"/><path class="cwpkvghxu"/><path class="m_oxabb8d wm-shine"/><path class="pf70twbhg wm-k"/><path class="v5ff83bdk wm-a"/><path class="gn_h-nhsr"/><path class="yl32r_55x"/><path class="wm-shine xnc-728ig"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:stocking"} {...others} />);
}

export default Component;
