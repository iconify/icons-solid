import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jfrbwwb6r.css';
import '../../css/w/wg-o4br_o.css';
import '../../css/o/ootrn0udf.css';
import '../../css/q/qc05g1awl.css';
import '../../css/t/tdo006bnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jfrbwwb6r"/><circle class="wg-o4br_o"/><circle class="ootrn0udf"/><path class="qc05g1awl"/><path class="tdo006bnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:price-gun"} {...others} />);
}

export default Component;
