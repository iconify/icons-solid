import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gizpjcqnv.css';
import '../../css/l/lhaalbbgl.css';
import '../../css/u/ueiqnsh5x.css';
import '../../css/q/qddbmobok.css';
import '../../css/k/kk4ry0agr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gizpjcqnv"/><circle class="lhaalbbgl"/><rect class="ueiqnsh5x"/><path class="qddbmobok"/><path class="kk4ry0agr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:santa"} {...others} />);
}

export default Component;
