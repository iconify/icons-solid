import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oip385blk.css';
import '../../css/n/nfpqr2lgn.css';
import '../../css/f/fcj3vrb6a.css';
import '../../css/t/t6bgmvbzo.css';
import '../../css/w/wfyy2v3qa.css';
import '../../css/x/xab1sxbol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="oip385blk"/><path class="nfpqr2lgn"/><path class="fcj3vrb6a"/><path class="t6bgmvbzo"/><path class="wfyy2v3qa"/><path class="xab1sxbol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-network"} {...others} />);
}

export default Component;
