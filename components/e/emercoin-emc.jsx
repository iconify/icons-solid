import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/u/ub_jo-bpk.css';
import '../../css/n/n-uxdmbdd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="ub_jo-bpk"/><path class="n-uxdmbdd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emercoin-emc"} {...others} />);
}

export default Component;
