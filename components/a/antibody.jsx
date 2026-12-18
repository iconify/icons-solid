import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="12.5" y2="21"/><line x1="12" x2="6.5" y1="12.5" y2="5"/><line x1="12" x2="17.5" y1="12.5" y2="5"/><line x1="7.5" x2="3.75" y1="12" y2="7"/><line x1="16.5" x2="20.25" y1="12" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:antibody"} {...others} />);
}

export default Component;
