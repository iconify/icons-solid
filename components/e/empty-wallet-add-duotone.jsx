import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dpqlf9hvi.css';
import '../../css/m/mig49p1hm.css';
import '../../css/a/axqc3wnkh.css';
import '../../css/v/vag5802ye.css';
import '../../css/j/jxab_cbvf.css';
import '../../css/l/le0qnu2dr.css';
import '../../css/y/y6ii7sbjd.css';
import '../../css/x/xm_9lfgdz.css';
import '../../css/s/st_hfrbvr.css';
import '../../css/s/sygutzbar.css';
import '../../css/p/pnngjpn9g.css';
import '../../css/d/d24yekbqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dpqlf9hvi"/><path class="mig49p1hm"/><path class="axqc3wnkh"/><path class="vag5802ye"/><path class="jxab_cbvf"/></g><path class="le0qnu2dr"/><path class="y6ii7sbjd"/><path class="xm_9lfgdz"/><path class="st_hfrbvr"/><path class="sygutzbar"/><path class="pnngjpn9g"/><path class="d24yekbqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-add-duotone"} {...others} />);
}

export default Component;
