import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h3lqqcckl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h3lqqcckl"/><line x1="12" x2="12" y1="2.75" y2="5"/><line x1="9.5" x2="14.5" y1="2.75" y2="2.75"/><line x1="7" x2="17" y1="13" y2="13"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gas-cylinder"} {...others} />);
}

export default Component;
