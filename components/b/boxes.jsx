import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cntuz0mpr.css';
import '../../css/g/gzs0tqc0v.css';
import '../../css/e/e-nbucrak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cntuz0mpr"/><line x1="12" x2="7" y1="8" y2="5.5"/><line x1="12" x2="17" y1="8" y2="5.5"/><line x1="12" x2="12" y1="8" y2="12.5"/><path class="gzs0tqc0v"/><line x1="12" x2="3" y1="16" y2="11.5"/><line x1="12" x2="21" y1="16" y2="11.5"/><line x1="12" x2="12" y1="16" y2="21"/><path class="e-nbucrak"/><line x1="7.5" x2="7.5" y1="13.75" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boxes"} {...others} />);
}

export default Component;
