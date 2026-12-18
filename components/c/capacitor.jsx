import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="10" x2="10" y1="5.5" y2="18.5"/><line x1="14" x2="14" y1="5.5" y2="18.5"/><line x1="3" x2="10" y1="12" y2="12"/><line x1="14" x2="21" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:capacitor"} {...others} />);
}

export default Component;
