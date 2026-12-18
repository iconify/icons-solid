import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/q/qx4wkjbua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><path class="qx4wkjbua"/><line x1="10.5" x2="16.5" y1="6.75" y2="6.75"/><line x1="6.5" x2="17.5" y1="14" y2="14"/><line x1="6.5" x2="14" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:command-palette"} {...others} />);
}

export default Component;
