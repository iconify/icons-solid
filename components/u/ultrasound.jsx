import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7yocegkf.css';
import '../../css/x/xw_chtfgf.css';
import '../../css/n/n0wf4py0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="k7yocegkf"/><path class="xw_chtfgf"/><circle class="n0wf4py0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ultrasound"} {...others} />);
}

export default Component;
