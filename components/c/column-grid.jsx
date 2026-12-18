import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="9" x2="9" y1="3" y2="6.5"/><line x1="9" x2="9" y1="10" y2="14"/><line x1="9" x2="9" y1="17.5" y2="21"/><line x1="15" x2="15" y1="3" y2="6.5"/><line x1="15" x2="15" y1="10" y2="14"/><line x1="15" x2="15" y1="17.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:column-grid"} {...others} />);
}

export default Component;
