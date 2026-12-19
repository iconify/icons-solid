import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';
import '../../css/z/zh8nijl8a.css';
import '../../css/t/tljhglbsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="tg9x-ybvq"/><path class="uulo2fbua"/><path class="zh8nijl8a"/><path class="tljhglbsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-add-broken"} {...others} />);
}

export default Component;
