import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/at9vis2lk.css';
import '../../css/f/fou8_rbhl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="at9vis2lk"/><line x1="16.5" x2="21" y1="12.5" y2="12.5"/><path class="fou8_rbhl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:frying-pan"} {...others} />);
}

export default Component;
