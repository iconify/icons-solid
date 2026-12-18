import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kt5w21ble.css';
import '../../css/d/d1wn_dbks.css';
import '../../css/m/mj0d8-ygs.css';
import '../../css/j/jhpfl2aku.css';
import '../../css/m/mtckh-b5a.css';
import '../../css/e/effs2xexh.css';
import '../../css/t/th-40juxj.css';
import '../../css/b/b03r9yb8o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="kt5w21ble"/><path class="d1wn_dbks"/><path class="mj0d8-ygs"/><path class="jhpfl2aku"/><path class="mtckh-b5a"/><path class="effs2xexh"/><path class="th-40juxj"/><path class="b03r9yb8o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shower"} {...others} />);
}

export default Component;
