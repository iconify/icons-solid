import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mdcpemi9x.css';
import '../../css/q/qgtb45bno.css';
import '../../css/i/ide5axbrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mdcpemi9x"/><path class="qgtb45bno"/><circle class="ide5axbrv"/><line x1="12" x2="12" y1="13.75" y2="16.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-jar"} {...others} />);
}

export default Component;
