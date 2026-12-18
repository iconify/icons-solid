import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gq46wynae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gq46wynae"/><line x1="15" x2="15" y1="6" y2="7.5"/><line x1="15" x2="15" y1="11.25" y2="12.75"/><line x1="15" x2="15" y1="16.5" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ticket"} {...others} />);
}

export default Component;
