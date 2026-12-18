import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ockq-xgkn.css';
import '../../css/j/jb-du62iw.css';
import '../../css/m/mg4yu5dte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ockq-xgkn"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><rect class="jb-du62iw"/><line x1="17" x2="17" y1="15.5" y2="21"/><path class="mg4yu5dte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:calendar-gift"} {...others} />);
}

export default Component;
