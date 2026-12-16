import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ecprkacfe.css';
import '../../css/x/xz_lg8k6q.css';
import '../../css/n/nmbqfzb3f.css';
import '../../css/l/l-r2e4a3l.css';
import '../../css/t/tvhncfcro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ecprkacfe"/><path class="wm-k xz_lg8k6q"/><path class="nmbqfzb3f wm-a"/><path class="l-r2e4a3l wm-k"/><path class="tvhncfcro wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ant-sketch"} {...others} />);
}

export default Component;
