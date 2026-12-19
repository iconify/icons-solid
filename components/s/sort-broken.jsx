import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/ng73ajb4n.css';
import '../../css/z/zv_6y0b7x.css';
import '../../css/p/pxm31nsma.css';
import '../../css/n/n6kdhccvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="ng73ajb4n"/><path class="zv_6y0b7x"/><path class="pxm31nsma"/><path class="n6kdhccvk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sort-broken"} {...others} />);
}

export default Component;
