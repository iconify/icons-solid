import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylb4mk8ez.css';
import '../../css/d/dgd2c_bpu.css';
import '../../css/v/vazbq_i7t.css';
import '../../css/t/th-70bcor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ylb4mk8ez"/><rect class="dgd2c_bpu"/><path class="vazbq_i7t"/><path class="th-70bcor"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swim-goggles"} {...others} />);
}

export default Component;
