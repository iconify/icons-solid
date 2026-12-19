import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n8w460b4r.css';
import '../../css/s/sat-x9bzw.css';
import '../../css/z/zh8nijl8a.css';
import '../../css/t/tljhglbsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="n8w460b4r"/><path class="sat-x9bzw"/><path class="zh8nijl8a"/><path class="tljhglbsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-cross-broken"} {...others} />);
}

export default Component;
