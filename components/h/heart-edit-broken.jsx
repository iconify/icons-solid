import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k8n8s4vni.css';
import '../../css/q/qd39h_brs.css';
import '../../css/v/vdcnohbxs.css';
import '../../css/f/fq65xjtvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k8n8s4vni"/><path class="qd39h_brs"/><path class="vdcnohbxs"/><path class="fq65xjtvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-edit-broken"} {...others} />);
}

export default Component;
