import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic3sdnb9j.css';
import '../../css/c/c9fm3tbcq.css';
import '../../css/o/o_vagwbtd.css';
import '../../css/k/ku09t65dm.css';
import '../../css/n/n3rs8e6ho.css';
import '../../css/p/p01ihvbui.css';
import '../../css/c/c5aus932r.css';
import '../../css/b/bw4rmmbty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ic3sdnb9j"/><path class="c9fm3tbcq"/><path class="o_vagwbtd"/><path class="ku09t65dm"/><path class="n3rs8e6ho"/><path class="p01ihvbui"/><path class="c5aus932r"/><path class="bw4rmmbty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:move"} {...others} />);
}

export default Component;
