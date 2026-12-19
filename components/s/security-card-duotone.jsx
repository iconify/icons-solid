import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ij9onpbep.css';
import '../../css/s/s-41x2d_g.css';
import '../../css/m/m_v41abnt.css';
import '../../css/l/lkccvsaie.css';
import '../../css/p/p4ygixbpi.css';
import '../../css/c/cyi2gibvt.css';
import '../../css/q/qv0emdv7d.css';
import '../../css/i/ixonkzb1v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ij9onpbep"/><path class="s-41x2d_g"/><path class="m_v41abnt"/></g><path class="lkccvsaie"/><path class="p4ygixbpi"/><path class="cyi2gibvt"/><path class="qv0emdv7d"/><path class="ixonkzb1v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-card-duotone"} {...others} />);
}

export default Component;
