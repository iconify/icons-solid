import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hcjlwt-zw.css';
import '../../css/l/l53hzacnr.css';
import '../../css/t/teo73my1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hcjlwt-zw"/><circle class="l53hzacnr"/><path class="teo73my1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:doll"} {...others} />);
}

export default Component;
