import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4tay-_pu.css';
import '../../css/z/zehxkiwtg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="f4tay-_pu"/><path class="zehxkiwtg"/><line x1="9" x2="15" y1="6.5" y2="6.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:letter"} {...others} />);
}

export default Component;
