import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="7" y2="3"/><line x1="15.54" x2="18.36" y1="8.46" y2="5.64"/><line x1="17" x2="21" y1="12" y2="12"/><line x1="15.54" x2="18.36" y1="15.54" y2="18.36"/><line x1="12" x2="12" y1="17" y2="21"/><line x1="8.46" x2="5.64" y1="15.54" y2="18.36"/><line x1="7" x2="3" y1="12" y2="12"/><line x1="8.46" x2="5.64" y1="8.46" y2="5.64"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:loader"} {...others} />);
}

export default Component;
