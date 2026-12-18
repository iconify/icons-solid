import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ym84gvbck.css';
import '../../css/g/gw5gdbnue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ym84gvbck"/><line x1="12" x2="12" y1="3" y2="9"/><line x1="12" x2="12" y1="15" y2="21"/><rect class="gw5gdbnue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-row"} {...others} />);
}

export default Component;
