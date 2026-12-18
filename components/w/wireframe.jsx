import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/m/msglqfb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="7.5" y2="7.5"/><rect class="msglqfb6n"/><line x1="6.5" x2="11.5" y1="11" y2="17.5"/><line x1="11.5" x2="6.5" y1="11" y2="17.5"/><line x1="15" x2="18" y1="11.5" y2="11.5"/><line x1="15" x2="18" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wireframe"} {...others} />);
}

export default Component;
