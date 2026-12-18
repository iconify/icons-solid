import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhp8sv2we.css';
import '../../css/p/pug8hsa2n.css';
import '../../css/y/yh5745btk.css';
import '../../css/y/ypbxosbte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xhp8sv2we"/><circle class="pug8hsa2n"/><path class="yh5745btk"/><line x1="8.5" x2="8.5" y1="6.5" y2="9.5"/><path class="ypbxosbte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:delivery-truck-dollar"} {...others} />);
}

export default Component;
