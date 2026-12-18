import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="7.5" x2="7.5" y1="3" y2="21"/><line x1="16.5" x2="16.5" y1="3" y2="21"/><line x1="3" x2="21" y1="7.5" y2="7.5"/><line x1="3" x2="21" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:artboard"} {...others} />);
}

export default Component;
