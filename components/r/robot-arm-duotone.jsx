import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/lmi06cb7u.css';
import '../../css/u/uz712lkhi.css';
import '../../css/p/pc42lgbts.css';
import '../../css/u/uz0xarbvo.css';
import '../../css/i/i4aj8ebgz.css';
import '../../css/i/iq2t2nb8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="lmi06cb7u"/><path class="uz712lkhi"/><path class="pc42lgbts"/><path class="uz0xarbvo"/><path class="i4aj8ebgz"/><path class="iq2t2nb8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:robot-arm-duotone"} {...others} />);
}

export default Component;
