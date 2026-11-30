import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zmzm1pkzd.css';
import '../../css/i/i-mmwwbni.css';
import '../../css/f/fxmz6cc2s.css';
import '../../css/q/qbeslrb1e.css';
import '../../css/q/q2q0_732a.css';
import '../../css/b/bna6l9bqv.css';
import '../../css/d/ddhkhq0ec.css';
import '../../css/r/rmrb0ibeg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zmzm1pkzd"/><path class="i-mmwwbni"/><path class="fxmz6cc2s"/><path class="qbeslrb1e"/><path class="q2q0_732a"/><path class="bna6l9bqv"/><path class="ddhkhq0ec"/><path class="rmrb0ibeg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trending-up-down-duotone"} {...others} />);
}

export default Component;
