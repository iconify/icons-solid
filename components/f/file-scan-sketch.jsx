import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ye9pj0i3d.css';
import '../../css/n/ngt2mcn4f.css';
import '../../css/s/s_lkhubtn.css';
import '../../css/t/tzh90sbdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ye9pj0i3d"/><path class="ngt2mcn4f wm-k"/><path class="s_lkhubtn wm-k"/><path class="tzh90sbdp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-scan-sketch"} {...others} />);
}

export default Component;
