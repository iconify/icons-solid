import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bljted3fm.css';
import '../../css/o/otisg1b2p.css';
import '../../css/x/xn706lbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bljted3fm"/><path class="otisg1b2p"/><path class="xn706lbij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swan"} {...others} />);
}

export default Component;
