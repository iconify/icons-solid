import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvv0kcbpb.css';
import '../../css/m/m_vleo2qj.css';
import '../../css/v/vx_2jv4iy.css';
import '../../css/n/naq653btn.css';
import '../../css/l/ltsb5rbev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gvv0kcbpb"/><path class="m_vleo2qj"/><circle class="vx_2jv4iy"/><circle class="naq653btn"/><path class="ltsb5rbev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:deer"} {...others} />);
}

export default Component;
