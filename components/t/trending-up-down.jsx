import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q2q0_732a.css';
import '../../css/b/bna6l9bqv.css';
import '../../css/d/ddhkhq0ec.css';
import '../../css/r/rmrb0ibeg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q2q0_732a"/><path class="bna6l9bqv"/><path class="ddhkhq0ec"/><path class="rmrb0ibeg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trending-up-down"} {...others} />);
}

export default Component;
