import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l4hj2rbzg.css';
import '../../css/m/mhghih77i.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/n/n09wlp2bq.css';
import '../../css/h/hm4_ibblt.css';
import '../../css/u/uz6z45bxf.css';
import '../../css/c/c91c7goec.css';
import '../../css/x/xv_uy-t-h.css';
import '../../css/t/tpm-sil4m.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/h/hkoygibkj.css';
import '../../css/x/xmnew9rzc.css';
import '../../css/k/kuo5xz7cg.css';
import '../../css/h/h5-g_7lny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l4hj2rbzg"/><path class="mhghih77i"/><path class="s8-s61bjk"/><path class="n09wlp2bq"/><path class="hm4_ibblt"/><path class="uz6z45bxf"/><path class="c91c7goec"/><path class="xv_uy-t-h"/><path class="tpm-sil4m"/><path class="sxs-rfblv"/><path class="hkoygibkj"/><path class="xmnew9rzc"/><path class="kuo5xz7cg"/><path class="h5-g_7lny"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:repeat-off-duotone"} {...others} />);
}

export default Component;
