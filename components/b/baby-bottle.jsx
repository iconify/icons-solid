import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oqn66uy5y.css';
import '../../css/r/rvmgrt55m.css';
import '../../css/b/bin_jfb9p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oqn66uy5y"/><rect class="rvmgrt55m"/><path class="bin_jfb9p"/><line x1="8.5" x2="10.5" y1="12.5" y2="12.5"/><line x1="8.5" x2="10.5" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baby-bottle"} {...others} />);
}

export default Component;
