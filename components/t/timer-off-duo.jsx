import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a25a8xd8u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l-2uo4b0t.css';
import '../../css/w/wubl14bpl.css';
import '../../css/o/o-hyf0yes.css';
import '../../css/w/w2cdp8b0r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a25a8xd8u secondary"/><g class="dt0cm9dhy primary"><path class="l-2uo4b0t"/><path class="wubl14bpl"/><path class="o-hyf0yes"/><path class="w2cdp8b0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:timer-off-duo"} {...others} />);
}

export default Component;
