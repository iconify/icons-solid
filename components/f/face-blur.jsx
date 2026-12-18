import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqo6152hl.css';
import '../../css/t/t05e5mlvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="tqo6152hl"/><line x1="8.5" x2="15.5" y1="6" y2="6"/><line x1="8.5" x2="15.5" y1="9" y2="9"/><path class="t05e5mlvv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:face-blur"} {...others} />);
}

export default Component;
