import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fy0dhpela.css';
import '../../css/y/yqp-c9b1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fy0dhpela"/><path class="yqp-c9b1h"/><line x1="6.04" x2="17.96" y1="12.5" y2="12.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pitcher"} {...others} />);
}

export default Component;
