import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dwtfx531y.css';
import '../../css/q/qau7_20ue.css';
import '../../css/m/mytpkzbuv.css';
import '../../css/x/xqyj3cpjn.css';
import '../../css/j/jtr5ig67x.css';
import '../../css/i/ifklzpgnv.css';
import '../../css/k/ki35voqil.css';
import '../../css/s/sfa9dxbev.css';
import '../../css/e/ep0xjeyrp.css';
import '../../css/s/s50ffacws.css';
import '../../css/z/z1gad3g-v.css';
import '../../css/w/w86mmpmor.css';
import '../../css/l/lf7z1cbqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dwtfx531y"/><path class="qau7_20ue"/><path class="mytpkzbuv"/><path class="xqyj3cpjn"/><path class="jtr5ig67x"/><path class="ifklzpgnv"/><path class="ki35voqil"/><path class="sfa9dxbev"/><path class="ep0xjeyrp"/><path class="s50ffacws"/><path class="z1gad3g-v"/><path class="w86mmpmor"/><path class="lf7z1cbqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:opacity"} {...others} />);
}

export default Component;
