import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lttwebcdz.css';
import '../../css/v/vuxpx_biz.css';
import '../../css/t/tlq009b_r.css';
import '../../css/a/ae2l_4bpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="lttwebcdz"/><path class="vuxpx_biz"/><path class="tlq009b_r"/><path class="ae2l_4bpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-twotone"} {...others} />);
}

export default Component;
