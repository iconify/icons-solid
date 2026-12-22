import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yubpb17jb.css';
import '../../css/f/fy5tcue4q.css';
import '../../css/v/vjcwskr1e.css';
import '../../css/w/w_zknx3sb.css';
import '../../css/o/o4blh7tpf.css';
import '../../css/d/dtrdo6jry.css';
import '../../css/n/nkyv7pb7f.css';
import '../../css/k/k4-jn1weg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="yubpb17jb"/><path class="fy5tcue4q"/><path class="vjcwskr1e"/><path class="w_zknx3sb"/><path class="o4blh7tpf"/><path class="dtrdo6jry"/><path class="nkyv7pb7f"/><path class="k4-jn1weg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:apple"} {...others} />);
}

export default Component;
