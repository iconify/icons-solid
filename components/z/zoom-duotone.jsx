import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/l/l0il4vbdd.css';
import '../../css/i/i5w1ujbrt.css';
import '../../css/x/x_eux_b8y.css';
import '../../css/s/s7a63zbrl.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path clip-rule="evenodd" class="l0il4vbdd"/><path clip-rule="evenodd" class="i5w1ujbrt"/></g><path class="x_eux_b8y"/><path class="s7a63zbrl"/><path class="e-ycsdbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zoom-duotone"} {...others} />);
}

export default Component;
