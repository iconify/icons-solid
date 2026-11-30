import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/icdia2nyg.css';
import '../../css/y/yzwhizbuk.css';
import '../../css/b/bmrii3b1k.css';
import '../../css/i/ijh_x7imr.css';
import '../../css/x/xkwwy7bwj.css';
import '../../css/y/yiu6d6b6b.css';
import '../../css/z/zbgdx6bcf.css';
import '../../css/u/uoxqamick.css';
import '../../css/v/vxr-ddbnw.css';
import '../../css/j/jfkhqbcut.css';
import '../../css/b/bkwzn3blh.css';
import '../../css/m/mkg3ehvar.css';
import '../../css/q/qrq72_-8x.css';
import '../../css/e/e1-21wt_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="icdia2nyg"/><path class="yzwhizbuk"/><path class="bmrii3b1k"/><path class="ijh_x7imr"/><path class="xkwwy7bwj"/><path class="yiu6d6b6b"/><path class="zbgdx6bcf"/><path class="uoxqamick"/><path class="vxr-ddbnw"/><path class="jfkhqbcut"/><path class="bkwzn3blh"/><path class="mkg3ehvar"/><path class="qrq72_-8x"/><path class="e1-21wt_n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:refresh-off-duotone"} {...others} />);
}

export default Component;
