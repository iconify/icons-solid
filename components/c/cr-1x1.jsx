import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/x/x2ob6bc_q.css';
import '../../css/z/zzjm9eb0d.css';
import '../../css/n/nutv2vb5g.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="x2ob6bc_q"/><path class="zzjm9eb0d"/><path class="nutv2vb5g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cr-1x1"} {...others} />);
}

export default Component;
