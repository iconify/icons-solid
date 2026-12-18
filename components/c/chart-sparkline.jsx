import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gpuh-gz7n.css';
import '../../css/m/mgyr7zbsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gpuh-gz7n"/><circle class="mgyr7zbsk"/><line x1="3" x2="21" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-sparkline"} {...others} />);
}

export default Component;
