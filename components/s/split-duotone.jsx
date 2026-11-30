import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ydcrkkbdy.css';
import '../../css/o/oaxxdpb-o.css';
import '../../css/h/havzotbrb.css';
import '../../css/s/s-ekhfncd.css';
import '../../css/b/btolhcbkj.css';
import '../../css/n/nfl58bb8i.css';
import '../../css/r/r59-ifbsu.css';
import '../../css/d/dppl97b9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ydcrkkbdy"/><path class="oaxxdpb-o"/><path class="havzotbrb"/><path class="s-ekhfncd"/><path class="btolhcbkj"/><path class="nfl58bb8i"/><path class="r59-ifbsu"/><path class="dppl97b9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:split-duotone"} {...others} />);
}

export default Component;
