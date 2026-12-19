import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hbql4_bqb.css';
import '../../css/o/octze2_uz.css';
import '../../css/k/k1u2ymp3d.css';
import '../../css/d/dbpnpknqo.css';
import '../../css/c/ck_jo8d4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hbql4_bqb"/><path class="octze2_uz"/></g><path class="k1u2ymp3d"/><path class="dbpnpknqo"/><path class="ck_jo8d4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-tick-duotone"} {...others} />);
}

export default Component;
