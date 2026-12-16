import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gdo8c2bjg.css';
import '../../css/z/zb0j24b0d.css';
import '../../css/f/fa25wbcpw.css';
import '../../css/b/bpfl27wox.css';
import '../../css/g/ga3p1oj3a.css';
import '../../css/e/e-teabceg.css';
import '../../css/w/wtnp_mb0p.css';
import '../../css/z/ze5ba-s4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gdo8c2bjg wm-k"/><path class="wm-k zb0j24b0d"/><path class="fa25wbcpw wm-k"/><path class="bpfl27wox wm-a"/><path class="ga3p1oj3a wm-a"/><path class="e-teabceg wm-a"/><path class="wm-shine wtnp_mb0p"/><path class="wm-a ze5ba-s4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:rotate-3d"} {...others} />);
}

export default Component;
