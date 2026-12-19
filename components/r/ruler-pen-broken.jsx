import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/b/b768h3b4f.css';
import '../../css/f/flqgzlfiu.css';
import '../../css/d/ddpxixe8e.css';
import '../../css/k/kdb2ko9-g.css';
import '../../css/x/xun_zkbtd.css';
import '../../css/o/ozdrnfnws.css';
import '../../css/x/xs1b5o44k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="b768h3b4f"/><path class="flqgzlfiu"/><path class="ddpxixe8e"/><path class="kdb2ko9-g"/><path class="xun_zkbtd"/><path class="ozdrnfnws"/><path class="xs1b5o44k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-pen-broken"} {...others} />);
}

export default Component;
