import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/byf_k2bxs.css';
import '../../css/n/nulq3bbnm.css';
import '../../css/h/hwbmsebcr.css';
import '../../css/r/rv3vyrb_t.css';
import '../../css/t/t631f2b8j.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="byf_k2bxs"/><path class="nulq3bbnm"/><path class="hwbmsebcr"/><path class="rv3vyrb_t"/><path class="t631f2b8j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kn-4x3"} {...others} />);
}

export default Component;
