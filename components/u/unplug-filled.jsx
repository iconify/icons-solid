import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/do_xpqm4s.css';
import '../../css/d/d2h0cpn8u.css';
import '../../css/b/bsdzlxb1w.css';
import '../../css/o/ovs5-tbob.css';
import '../../css/y/yiywo7wqe.css';
import '../../css/d/djjffpfkt.css';
import '../../css/k/kf55s9joa.css';
import '../../css/l/lalwuobam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="do_xpqm4s"/><path class="d2h0cpn8u"/><path class="bsdzlxb1w"/><path class="ovs5-tbob"/><path class="yiywo7wqe"/><path class="djjffpfkt"/><path class="kf55s9joa"/><path class="lalwuobam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:unplug-filled"} {...others} />);
}

export default Component;
