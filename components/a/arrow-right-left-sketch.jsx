import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zfwns2usd.css';
import '../../css/p/p5y0n3b6s.css';
import '../../css/a/a3as68b0g.css';
import '../../css/b/b25o0sbpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k zfwns2usd"/><path class="p5y0n3b6s wm-a"/><path class="a3as68b0g wm-k"/><path class="b25o0sbpd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-right-left-sketch"} {...others} />);
}

export default Component;
