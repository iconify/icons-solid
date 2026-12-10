import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/s/smjdh7ewc.css';
import '../../css/n/ns1zk6mqd.css';
import '../../css/u/ug1dfgcfn.css';
import '../../css/c/c1h9arb5q.css';
import '../../css/w/wsjkj1bfq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="smjdh7ewc"/><path class="ns1zk6mqd"/><path class="ug1dfgcfn"/><path class="c1h9arb5q"/><path class="wsjkj1bfq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ss-1x1"} {...others} />);
}

export default Component;
