import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k1fjsxc0r.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a5je-8bvt.css';
import '../../css/w/wb6tms-un.css';
import '../../css/f/f9d6j4bsa.css';
import '../../css/j/j-wq04xhu.css';
import '../../css/w/wr3oaouqq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k1fjsxc0r secondary"/><g class="dt0cm9dhy primary"><path class="a5je-8bvt"/><path class="wb6tms-un"/><path class="f9d6j4bsa"/><path class="j-wq04xhu"/><path class="wr3oaouqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mic-off-duo"} {...others} />);
}

export default Component;
