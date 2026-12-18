import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qd-oy9bjs.css';
import '../../css/z/zexs2acwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qd-oy9bjs"/><path class="zexs2acwu"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:standing-stones"} {...others} />);
}

export default Component;
