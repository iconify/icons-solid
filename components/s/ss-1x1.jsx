import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/s/smjdh7ewc.css';
import '../../css/j/jpt1ktb9o.css';
import '../../css/u/ug1dfgcfn.css';
import '../../css/l/lg59-ybgl.css';
import '../../css/n/nygep4qyg.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="smjdh7ewc"/><path class="jpt1ktb9o"/><path class="ug1dfgcfn"/><path class="lg59-ybgl"/><path class="nygep4qyg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ss-1x1"} {...others} />);
}

export default Component;
