import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ytgzcnb6k.css';
import '../../css/u/umt09ib0y.css';
import '../../css/d/dxlfp7byf.css';
import '../../css/n/nts7uubhh.css';
import '../../css/k/k162fybum.css';
import '../../css/s/sbmxrzbio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ytgzcnb6k"/><path class="umt09ib0y"/><circle class="dxlfp7byf"/><circle class="nts7uubhh"/><circle class="k162fybum"/><circle class="sbmxrzbio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-arc"} {...others} />);
}

export default Component;
