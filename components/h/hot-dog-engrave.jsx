import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/h0e_kbb1d.css';
import '../../css/e/e6wvbt_qc.css';
import '../../css/q/qd54zlb6m.css';
import '../../css/z/z-ulhjbzb.css';
import '../../css/x/xguwxp2oc.css';
import '../../css/w/wnkwui6qd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="h0e_kbb1d wm-k"/><path class="e6wvbt_qc wm-a"/><path class="qd54zlb6m wm-shadow"/><path class="wm-k z-ulhjbzb"/><path class="wm-a xguwxp2oc"/><path class="wm-a wnkwui6qd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hot-dog-engrave"} {...others} />);
}

export default Component;
