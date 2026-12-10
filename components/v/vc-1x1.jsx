import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/n/n2bn49brd.css';
import '../../css/a/a6u5w4-5s.css';
import '../../css/k/kpfglzk7o.css';
import '../../css/c/crfxkzbhl.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="n2bn49brd"/><path class="a6u5w4-5s"/><path class="kpfglzk7o"/></g><path class="crfxkzbhl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:vc-1x1"} {...others} />);
}

export default Component;
