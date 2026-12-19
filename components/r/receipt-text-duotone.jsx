import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u1j1robpz.css';
import '../../css/r/rgmmx9b8y.css';
import '../../css/j/j7pj69x0x.css';
import '../../css/z/zrsb8s31p.css';
import '../../css/t/tkosc909l.css';
import '../../css/m/m85lygbha.css';
import '../../css/u/uaop-p9lf.css';
import '../../css/a/amooncryb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u1j1robpz"/><path class="rgmmx9b8y"/><path class="j7pj69x0x"/><path class="zrsb8s31p"/></g><path class="tkosc909l"/><path class="m85lygbha"/><path class="uaop-p9lf"/><path class="amooncryb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-text-duotone"} {...others} />);
}

export default Component;
