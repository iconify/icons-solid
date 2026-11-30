import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/qv9zyob3j.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/g/g7a-xgufn.css';
import '../../css/v/v9z5c3hpj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="qv9zyob3j"/><path class="sqfdws_dg"/><path class="g7a-xgufn"/><path class="v9z5c3hpj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circuit-board-duotone"} {...others} />);
}

export default Component;
