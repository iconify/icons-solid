import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy2ci-q1s.css';
import '../../css/l/llpahnxgq.css';
import '../../css/k/kbhdqdbmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zy2ci-q1s"/><rect class="llpahnxgq"/><path class="kbhdqdbmn"/><line x1="15" x2="18.5" y1="6.5" y2="3"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:honey"} {...others} />);
}

export default Component;
