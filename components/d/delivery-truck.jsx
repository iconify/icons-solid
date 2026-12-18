import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/um_0dgwlg.css';
import '../../css/p/pug8hsa2n.css';
import '../../css/f/fxgvf7lgq.css';
import '../../css/y/y38m9wobp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="um_0dgwlg"/><line x1="9" x2="15.5" y1="17.5" y2="17.5"/><circle class="pug8hsa2n"/><circle class="fxgvf7lgq"/><path class="y38m9wobp"/><line x1="8.5" x2="8.5" y1="6.5" y2="9.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:delivery-truck"} {...others} />);
}

export default Component;
