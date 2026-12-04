import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j2iy-7_xm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lsyu_dbev.css';
import '../../css/w/wbjktub-u.css';
import '../../css/v/vzgjllc6q.css';
import '../../css/y/ydsis899y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j2iy-7_xm secondary"/><g class="dt0cm9dhy primary"><path class="lsyu_dbev"/><path class="wbjktub-u"/><path class="vzgjllc6q"/><path class="ydsis899y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-d-duo"} {...others} />);
}

export default Component;
