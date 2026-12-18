import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sl6ergl1b.css';
import '../../css/h/hs3yljbrb.css';
import '../../css/q/qy4_2lb3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="sl6ergl1b"/><circle class="hs3yljbrb"/><circle class="qy4_2lb3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-venn"} {...others} />);
}

export default Component;
