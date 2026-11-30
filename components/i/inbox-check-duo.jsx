import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bodthoqfj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkw_q1bwg.css';
import '../../css/f/f2ko8hdgy.css';
import '../../css/v/vo6ezkpyw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bodthoqfj secondary"/><g class="dt0cm9dhy primary"><path class="nkw_q1bwg"/><path class="f2ko8hdgy"/><path class="vo6ezkpyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:inbox-check-duo"} {...others} />);
}

export default Component;
