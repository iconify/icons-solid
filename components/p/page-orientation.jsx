import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_vaeubxr.css';
import '../../css/c/ce3_ubbwz.css';
import '../../css/g/g59vm0bef.css';
import '../../css/a/atalg1b0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r_vaeubxr"/><rect class="ce3_ubbwz"/><path class="g59vm0bef"/><path class="atalg1b0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:page-orientation"} {...others} />);
}

export default Component;
