import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kteo98bsi.css';
import '../../css/w/waqzy9bqj.css';
import '../../css/j/jilgdwctm.css';
import '../../css/g/g6potulrp.css';
import '../../css/p/p0-y4qb8h.css';
import '../../css/w/wldawt4qk.css';
import '../../css/m/mi9-xqb-k.css';
import '../../css/q/q9hd9sfgc.css';
import '../../css/s/se16xzb3o.css';
import '../../css/k/kaxmqabqs.css';
import '../../css/h/hwpa1qani.css';
import '../../css/l/lbkg-_cgi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kteo98bsi wm-shadow"/><path class="waqzy9bqj wm-k"/><path class="jilgdwctm wm-k"/><path class="g6potulrp wm-k"/><path class="p0-y4qb8h wm-k"/><path class="wldawt4qk wm-k"/><path class="mi9-xqb-k wm-shine"/><path class="q9hd9sfgc wm-a"/><path class="se16xzb3o wm-a"/><path class="kaxmqabqs wm-a"/><path class="hwpa1qani wm-a"/><path class="lbkg-_cgi wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:flower-2"} {...others} />);
}

export default Component;
