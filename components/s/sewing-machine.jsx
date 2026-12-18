import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cx-qsf3mc.css';
import '../../css/p/pvhis3buq.css';
import '../../css/c/cckpkbbne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cx-qsf3mc"/><rect class="pvhis3buq"/><line x1="6.25" x2="6.25" y1="13" y2="15.25"/><circle class="cckpkbbne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sewing-machine"} {...others} />);
}

export default Component;
