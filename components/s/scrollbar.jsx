import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="17.5" x2="17.5" y1="6.5" y2="11"/><line x1="6.5" x2="13" y1="7.5" y2="7.5"/><line x1="6.5" x2="13" y1="12" y2="12"/><line x1="6.5" x2="11" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scrollbar"} {...others} />);
}

export default Component;
