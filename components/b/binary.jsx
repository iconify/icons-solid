import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ews2-g7zv.css';
import '../../css/o/ow665qbbv.css';
import '../../css/t/t7mh03lpm.css';
import '../../css/k/kfemzkbxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ews2-g7zv"/><rect class="ow665qbbv"/><rect class="t7mh03lpm"/><path class="kfemzkbxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:binary"} {...others} />);
}

export default Component;
