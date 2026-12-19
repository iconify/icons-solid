import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d65zxfb6r.css';
import '../../css/x/xynobdbpg.css';
import '../../css/t/tplk-bvai.css';
import '../../css/a/a4_umgbtc.css';
import '../../css/t/txwnuzkvj.css';
import '../../css/s/s5ofo0bsd.css';
import '../../css/h/hlvg3bcbh.css';
import '../../css/q/qftg-28ib.css';
import '../../css/t/t3ar8pb1n.css';
import '../../css/s/sb-00pbpl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d65zxfb6r"/><path class="xynobdbpg"/><path class="tplk-bvai"/><path class="a4_umgbtc"/><path class="txwnuzkvj"/></g><path class="s5ofo0bsd"/><path class="hlvg3bcbh"/><path class="qftg-28ib"/><path class="t3ar8pb1n"/><path class="sb-00pbpl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pet-duotone"} {...others} />);
}

export default Component;
