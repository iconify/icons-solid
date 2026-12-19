import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g8645y3uf.css';
import '../../css/a/a5xk91bhw.css';
import '../../css/f/ftd11obkr.css';
import '../../css/t/tiiy07b5w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g8645y3uf"/><path class="a5xk91bhw"/></g><path class="ftd11obkr"/><path class="tiiy07b5w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:glass-duotone"} {...others} />);
}

export default Component;
