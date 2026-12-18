import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cidv6kboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="cidv6kboi"/><line x1="4" x2="20" y1="8" y2="8"/><line x1="4" x2="20" y1="14" y2="14"/><line x1="7.5" x2="13.5" y1="11" y2="11"/><line x1="7.5" x2="15.5" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:symbol-class"} {...others} />);
}

export default Component;
