import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/y276g9hgw.css';
import '../../css/p/pm6wvodpg.css';
import '../../css/s/skb2sbbct.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="d2kvgvbvc"><path class="y276g9hgw"/><path class="pm6wvodpg"/><path class="skb2sbbct"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ga-1x1"} {...others} />);
}

export default Component;
