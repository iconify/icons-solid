import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pokuuybvz.css';
import '../../css/o/os5x-obsi.css';
import '../../css/j/jh2nrr3ap.css';
import '../../css/k/ked-t5bpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pokuuybvz"/><circle class="os5x-obsi"/><rect class="jh2nrr3ap"/><path class="ked-t5bpy"/><line x1="6" x2="18" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baby-changing"} {...others} />);
}

export default Component;
