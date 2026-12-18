import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2zrlt31d.css';
import '../../css/p/pycwafbxz.css';
import '../../css/v/vchjptkob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v2zrlt31d"/><circle class="pycwafbxz"/><path class="vchjptkob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:multi-tool"} {...others} />);
}

export default Component;
