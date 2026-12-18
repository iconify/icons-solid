import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/m/mu2m66n6k.css';
import '../../css/h/htszbdcbv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="mu2m66n6k"/><circle class="htszbdcbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:guidebook"} {...others} />);
}

export default Component;
