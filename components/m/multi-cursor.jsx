import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wuu_n-sll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wuu_n-sll"/><line x1="3.5" x2="10.5" y1="7" y2="7"/><line x1="3.5" x2="10.5" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:multi-cursor"} {...others} />);
}

export default Component;
