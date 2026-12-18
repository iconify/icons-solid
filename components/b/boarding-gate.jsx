import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wbzlxybnr.css';
import '../../css/l/lbm2-fbii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wbzlxybnr"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><path class="lbm2-fbii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boarding-gate"} {...others} />);
}

export default Component;
