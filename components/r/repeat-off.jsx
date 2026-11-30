import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xv_uy-t-h.css';
import '../../css/t/tpm-sil4m.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/h/hkoygibkj.css';
import '../../css/x/xmnew9rzc.css';
import '../../css/k/kuo5xz7cg.css';
import '../../css/h/h5-g_7lny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xv_uy-t-h"/><path class="tpm-sil4m"/><path class="sxs-rfblv"/><path class="hkoygibkj"/><path class="xmnew9rzc"/><path class="kuo5xz7cg"/><path class="h5-g_7lny"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:repeat-off"} {...others} />);
}

export default Component;
