import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gzzqy_6ne.css';
import '../../css/q/q0uee7bny.css';
import '../../css/v/vggm3sbdt.css';
import '../../css/m/m4064u0za.css';
import '../../css/v/vn9c6k5vo.css';
import '../../css/h/h0-6vfb2f.css';
import '../../css/x/x8fitccuc.css';
import '../../css/x/x8npmkbne.css';
import '../../css/q/quk467bpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gzzqy_6ne"/><path class="q0uee7bny"/><path class="vggm3sbdt"/><path class="m4064u0za"/><path class="vn9c6k5vo"/><path class="h0-6vfb2f"/><path class="x8fitccuc"/><path class="x8npmkbne"/><path class="quk467bpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-lock"} {...others} />);
}

export default Component;
