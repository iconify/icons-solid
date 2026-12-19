import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/r/rz93pxb6n.css';
import '../../css/a/as_bkqhbc.css';
import '../../css/l/la7ark01p.css';
import '../../css/t/tx-xic_qm.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="rz93pxb6n"/></g><path class="as_bkqhbc"/><path class="la7ark01p"/><path class="tx-xic_qm"/><path class="g7faa2bnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-left-square-duotone"} {...others} />);
}

export default Component;
