import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ia2cgdbyl.css';
import '../../css/g/gjtq48bji.css';
import '../../css/i/imdezvdit.css';
import '../../css/n/n9x65br-o.css';
import '../../css/t/t23hesynx.css';
import '../../css/m/m44kegb_k.css';
import '../../css/y/y577g_auh.css';
import '../../css/x/x_rg6_ypc.css';
import '../../css/p/paqt0w8ms.css';
import '../../css/h/hbswsvbzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ia2cgdbyl"/><path class="gjtq48bji"/><path class="imdezvdit"/><path class="n9x65br-o"/><path class="t23hesynx"/></g><path class="m44kegb_k"/><path class="y577g_auh"/><path class="x_rg6_ypc"/><path class="paqt0w8ms"/><path class="hbswsvbzv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-duotone"} {...others} />);
}

export default Component;
