import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qhv6lgbsr.css';
import '../../css/j/jkbz5-bdt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="7" y1="7.5" y2="7.5"/><rect class="qhv6lgbsr"/><line x1="14" x2="20.5" y1="7.5" y2="7.5"/><line x1="3.5" x2="3.5" y1="6" y2="9"/><line x1="20.5" x2="20.5" y1="6" y2="9"/><line x1="5" x2="9.5" y1="16.5" y2="16.5"/><rect class="jkbz5-bdt"/><line x1="17" x2="20.5" y1="16.5" y2="16.5"/><line x1="5" x2="5" y1="15" y2="18"/><line x1="20.5" x2="20.5" y1="15" y2="18"/><line x1="10.5" x2="10.5" y1="5" y2="10"/><line x1="12.5" x2="12.5" y1="14" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-box-plot"} {...others} />);
}

export default Component;
