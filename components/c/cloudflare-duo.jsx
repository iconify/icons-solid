import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rlcosnb9l.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ixc-5lbic.css';
import '../../css/x/xhbmk6rss.css';
import '../../css/y/ya5ot1u1x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rlcosnb9l secondary"/><g class="dt0cm9dhy primary"><path class="ixc-5lbic"/><path class="xhbmk6rss"/><path class="ya5ot1u1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:cloudflare-duo"} {...others} />);
}

export default Component;
