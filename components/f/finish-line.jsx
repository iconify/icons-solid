import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r0kytbkwp.css';
import '../../css/e/eykhsn83s.css';
import '../../css/j/jgw1cibvc.css';
import '../../css/m/mvkia-bbe.css';
import '../../css/x/x_26tebli.css';
import '../../css/e/e24tl8brp.css';
import '../../css/n/nl45_mbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r0kytbkwp"/><line x1="3" x2="3" y1="9.5" y2="21"/><line x1="21" x2="21" y1="9.5" y2="21"/><rect class="eykhsn83s"/><rect class="jgw1cibvc"/><rect class="mvkia-bbe"/><rect class="x_26tebli"/><rect class="e24tl8brp"/><rect class="nl45_mbsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:finish-line"} {...others} />);
}

export default Component;
