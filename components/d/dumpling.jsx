import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/snls41g1j.css';
import '../../css/c/c05p0f5-u.css';
import '../../css/r/r69l3zbuy.css';
import '../../css/u/ub3b71hgr.css';
import '../../css/v/virt83irq.css';
import '../../css/d/d-xrorheo.css';
import '../../css/i/i_zg93bgt.css';
import '../../css/f/f9_0vib8b.css';
import '../../css/m/mkzarbcpo.css';
import '../../css/u/uisos5bnk.css';
import '../../css/z/zw2_96v5g.css';
import '../../css/o/ovp16jb3r.css';
import '../../css/v/v-nt8s_ri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="snls41g1j wm-shadow"/><path class="c05p0f5-u"/><path class="r69l3zbuy"/><path class="ub3b71hgr"/><path class="virt83irq"/><path class="d-xrorheo"/><path class="i_zg93bgt"/><path class="f9_0vib8b"/><path class="mkzarbcpo"/><path class="uisos5bnk wm-shine"/><path class="wm-shine zw2_96v5g"/><path class="ovp16jb3r"/><path class="v-nt8s_ri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:dumpling"} {...others} />);
}

export default Component;
