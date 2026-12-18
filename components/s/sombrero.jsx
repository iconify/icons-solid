import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmwsetxct.css';
import '../../css/q/q68wde6cn.css';
import '../../css/z/zx26iwjrq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zmwsetxct"/><path class="q68wde6cn"/><path class="zx26iwjrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sombrero"} {...others} />);
}

export default Component;
