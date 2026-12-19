import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a5mcbpb2p.css';
import '../../css/k/kv_8dcbvk.css';
import '../../css/w/w3ma2_bbe.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/i/imko651pz.css';
import '../../css/w/wpvpqj1bq.css';
import '../../css/d/dx7tp0k8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="a5mcbpb2p"/><path class="kv_8dcbvk"/><path class="w3ma2_bbe"/><path class="h7wqe9wcf"/><path class="imko651pz"/><path class="wpvpqj1bq"/><path class="dx7tp0k8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-remove-broken"} {...others} />);
}

export default Component;
