import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ihx2vebka.css';
import '../../css/w/wjinplbks.css';
import '../../css/u/u48279bbe.css';
import '../../css/f/f85ykkbjy.css';
import '../../css/b/b7uwofb6q.css';
import '../../css/o/ogkydgbbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ihx2vebka"/><path class="wjinplbks"/><path class="u48279bbe"/><path class="f85ykkbjy"/><path class="b7uwofb6q"/><path class="ogkydgbbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:device-message-bulk"} {...others} />);
}

export default Component;
