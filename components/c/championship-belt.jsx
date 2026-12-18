import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/ztxhd8k6d.css';
import '../../css/s/soph0zjhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ztxhd8k6d"/><path class="soph0zjhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:championship-belt"} {...others} />);
}

export default Component;
