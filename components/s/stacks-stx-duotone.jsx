import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/r/rl2kpvb7l.css';
import '../../css/v/v1rhgbmnr.css';
import '../../css/k/kgdncvb5f.css';
import '../../css/p/pq_qlsbhl.css';
import '../../css/w/wvg0wzvhl.css';
import '../../css/v/v03pc6b7w.css';
import '../../css/q/qbfsv_vee.css';
import '../../css/h/hh-g-3bjp.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="rl2kpvb7l"/><path class="v1rhgbmnr"/></g><path class="kgdncvb5f"/><path class="pq_qlsbhl"/><path class="wvg0wzvhl"/><path class="v03pc6b7w"/><path class="qbfsv_vee"/><path class="hh-g-3bjp"/><path class="e-ycsdbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stacks-stx-duotone"} {...others} />);
}

export default Component;
