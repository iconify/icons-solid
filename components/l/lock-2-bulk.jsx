import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xplz4rdsn.css';
import '../../css/y/yxs9_yb7w.css';
import '../../css/y/yl87k0qcl.css';
import '../../css/x/x7lwqpmhr.css';
import '../../css/k/kzkkxnpnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xplz4rdsn"/><path class="yxs9_yb7w"/><path class="yl87k0qcl"/><path class="x7lwqpmhr"/><path class="kzkkxnpnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-2-bulk"} {...others} />);
}

export default Component;
