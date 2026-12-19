import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q5fswv56b.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/t/tg-breyic.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/j/j_usvdb-l.css';
import '../../css/a/aekfl63mk.css';
import '../../css/g/gov_9f0wh.css';
import '../../css/c/c8py1jbjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q5fswv56b"/><path class="zcb6j4b0k"/><path class="tg-breyic"/><path class="z4g2ijpvn"/><path class="j_usvdb-l"/><path class="aekfl63mk"/><path class="gov_9f0wh"/><path class="c8py1jbjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scanning-bulk"} {...others} />);
}

export default Component;
