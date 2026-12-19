import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/x06kchbqy.css';
import '../../css/l/lns2ezb_h.css';
import '../../css/o/oh7o3615q.css';
import '../../css/b/b158wtbeh.css';
import '../../css/z/zqch5wbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="x06kchbqy"/><path class="lns2ezb_h"/><path class="oh7o3615q"/><path class="b158wtbeh"/><path class="zqch5wbij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-2-broken"} {...others} />);
}

export default Component;
