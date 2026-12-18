import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="3.5" y1="4.25" y2="7.75"/><line x1="3.5" x2="3.5" y1="10.25" y2="13.75"/><line x1="7" x2="7" y1="10.25" y2="13.75"/><line x1="3.5" x2="3.5" y1="16.25" y2="19.75"/><line x1="7" x2="7" y1="16.25" y2="19.75"/><line x1="10.5" x2="10.5" y1="16.25" y2="19.75"/><line x1="14" x2="20.5" y1="6" y2="6"/><line x1="14" x2="20.5" y1="12" y2="12"/><line x1="14" x2="20.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:list-roman"} {...others} />);
}

export default Component;
