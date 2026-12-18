import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kljiqqb_p.css';
import '../../css/c/cmu40vbaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kljiqqb_p"/><line x1="8.21" x2="13.87" y1="11.31" y2="16.97"/><line x1="10.34" x2="20" y1="20.5" y2="20.5"/><path class="cmu40vbaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:magic-eraser"} {...others} />);
}

export default Component;
