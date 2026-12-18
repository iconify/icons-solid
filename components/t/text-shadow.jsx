import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.75" x2="15.75" y1="4" y2="4"/><line x1="10.25" x2="10.25" y1="4" y2="17"/><line x1="13.75" x2="19.25" y1="7.5" y2="7.5"/><line x1="13.75" x2="13.75" y1="7.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-shadow"} {...others} />);
}

export default Component;
