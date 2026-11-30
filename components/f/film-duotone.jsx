import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/z/z3c71dbbg.css';
import '../../css/h/h_s0kvp8l.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/a/at7s_9p5k.css';
import '../../css/e/ez39r6bms.css';
import '../../css/h/helr_84cg.css';
import '../../css/m/mu8g1qblq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="z3c71dbbg"/><path class="h_s0kvp8l"/><path class="ae-e09b3w"/><path class="at7s_9p5k"/><path class="ez39r6bms"/><path class="helr_84cg"/><path class="mu8g1qblq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:film-duotone"} {...others} />);
}

export default Component;
