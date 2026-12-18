import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d0f4gmpdb.css';
import '../../css/r/rdsyn-e6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d0f4gmpdb"/><line x1="9.25" x2="9.25" y1="7" y2="13"/><path class="rdsyn-e6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ip-address"} {...others} />);
}

export default Component;
