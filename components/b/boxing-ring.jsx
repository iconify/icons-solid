import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c19oau7pu.css';
import '../../css/z/zh-x3bn0l.css';
import '../../css/o/oei8ro5al.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c19oau7pu"/><rect class="zh-x3bn0l"/><path class="oei8ro5al"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boxing-ring"} {...others} />);
}

export default Component;
