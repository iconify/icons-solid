import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xno640bdm.css';
import '../../css/z/zeeubibxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="9" x2="9" y1="4" y2="14.5"/><circle class="xno640bdm"/><line x1="15" x2="15" y1="4" y2="14.5"/><circle class="zeeubibxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:priority-medium"} {...others} />);
}

export default Component;
