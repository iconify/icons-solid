import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rhx_bwhiw.css';
import '../../css/d/dlga4ecqc.css';
import '../../css/p/pv8mnlf_n.css';
import '../../css/c/cgi6aebyp.css';
import '../../css/j/jes-ovvpz.css';
import '../../css/r/rdb4pqcid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="rhx_bwhiw wm-k"/><path class="dlga4ecqc wm-s"/><path class="pv8mnlf_n wm-shadow"/><path class="cgi6aebyp wm-k"/><path class="jes-ovvpz wm-a"/><path class="rdb4pqcid wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:server-crash-engrave"} {...others} />);
}

export default Component;
