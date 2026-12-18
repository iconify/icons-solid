import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5.25" x2="5.25" y1="19.5" y2="15.5"/><line x1="9.75" x2="9.75" y1="19.5" y2="12"/><line x1="14.25" x2="14.25" y1="19.5" y2="8.5"/><line x1="18.75" x2="18.75" y1="19.5" y2="5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:signal"} {...others} />);
}

export default Component;
