import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3nebubye.css';
import '../../css/z/zj4c2q6zt.css';
import '../../css/m/mrzisbi4n.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="d3nebubye"/><rect class="zj4c2q6zt"/><rect class="mrzisbi4n"/><path class="yghwbpbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layout-dashboard-settings"} {...others} />);
}

export default Component;
