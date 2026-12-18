import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yjh9cnbaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yjh9cnbaf"/><line x1="5.5" x2="7" y1="12" y2="10.5"/><line x1="16.5" x2="18" y1="12" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sunglasses"} {...others} />);
}

export default Component;
