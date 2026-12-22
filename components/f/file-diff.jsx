import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ykvy2x0-u.css';
import '../../css/k/k8j6wtbpa.css';
import '../../css/j/jc_whlbih.css';
import '../../css/t/t2k8rbbae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ykvy2x0-u"/><path class="k8j6wtbpa"/><path class="jc_whlbih"/><path class="t2k8rbbae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-diff"} {...others} />);
}

export default Component;
