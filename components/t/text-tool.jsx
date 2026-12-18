import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp1ro8ben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tp1ro8ben"/><line x1="12" x2="12" y1="5" y2="19"/><line x1="9.5" x2="14.5" y1="19" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-tool"} {...others} />);
}

export default Component;
