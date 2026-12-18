import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l03c8-bte.css';
import '../../css/v/vuhiijbuz.css';
import '../../css/s/slqayr0zi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l03c8-bte"/><path class="vuhiijbuz"/><path class="slqayr0zi"/><line x1="9.5" x2="14.5" y1="11" y2="13"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blockchain"} {...others} />);
}

export default Component;
