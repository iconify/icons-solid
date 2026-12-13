import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/npb608xnl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tgrljobak.css';
import '../../css/b/b3dx90p6n.css';
import '../../css/o/ot2vlsbyl.css';
import '../../css/a/aiib4jn6h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="npb608xnl secondary"/><g class="dt0cm9dhy primary"><path class="tgrljobak"/><path class="b3dx90p6n"/><path class="ot2vlsbyl"/><path class="aiib4jn6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:angular-duo"} {...others} />);
}

export default Component;
