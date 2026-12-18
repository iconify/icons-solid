import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gv4v5bc5j.css';
import '../../css/c/cdfaqib5w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gv4v5bc5j"/><line x1="14.5" x2="16.5" y1="6.5" y2="6.5"/><line x1="14.5" x2="16.5" y1="10" y2="10"/><path class="cdfaqib5w"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><line x1="7" x2="7" y1="4" y2="11"/><line x1="3.97" x2="10.03" y1="5.75" y2="9.25"/><line x1="3.97" x2="10.03" y1="9.25" y2="5.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snow-depth"} {...others} />);
}

export default Component;
