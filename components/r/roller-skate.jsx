import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-s4-ebsx.css';
import '../../css/t/ti67b06nl.css';
import '../../css/o/ork9szb0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l-s4-ebsx"/><line x1="8.5" x2="11.5" y1="5.75" y2="5.75"/><line x1="8.5" x2="11.5" y1="8.5" y2="8.5"/><circle class="ti67b06nl"/><circle class="ork9szb0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:roller-skate"} {...others} />);
}

export default Component;
