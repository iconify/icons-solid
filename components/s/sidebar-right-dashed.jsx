import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="14.5" x2="14.5" y1="6.25" y2="8.25"/><line x1="14.5" x2="14.5" y1="11" y2="13"/><line x1="14.5" x2="14.5" y1="15.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sidebar-right-dashed"} {...others} />);
}

export default Component;
