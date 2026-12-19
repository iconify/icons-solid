import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zsu5s8asr.css';
import '../../css/y/yqhhjrb4t.css';
import '../../css/x/xchrl80ev.css';
import '../../css/q/qinwsd4-w.css';
import '../../css/w/wwod3xb_s.css';
import '../../css/o/odp5r2t5v.css';
import '../../css/z/zc4xxyhgw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zsu5s8asr"/><path class="yqhhjrb4t"/><path class="xchrl80ev"/><path class="qinwsd4-w"/><path class="wwod3xb_s"/><path class="odp5r2t5v"/><path class="zc4xxyhgw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-pen-outline"} {...others} />);
}

export default Component;
