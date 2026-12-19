import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nxf3a7hre.css';
import '../../css/u/ussc_er0l.css';
import '../../css/m/m_v2wfb0t.css';
import '../../css/j/jys9tkz_t.css';
import '../../css/p/pm9uagbia.css';
import '../../css/u/us172ibqa.css';
import '../../css/a/at1i8xbxs.css';
import '../../css/v/vt1l2b2px.css';
import '../../css/p/pvirlc_qd.css';
import '../../css/j/jxt-epb6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nxf3a7hre"/><path class="ussc_er0l"/><path class="m_v2wfb0t"/><path class="jys9tkz_t"/><path class="pm9uagbia"/></g><path class="us172ibqa"/><path class="at1i8xbxs"/><path class="vt1l2b2px"/><path class="pvirlc_qd"/><path class="jxt-epb6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-4-duotone"} {...others} />);
}

export default Component;
