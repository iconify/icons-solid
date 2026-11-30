import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/llszo2tny.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yoqei553j.css';
import '../../css/x/xad6mo6lm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="llszo2tny secondary"/><g class="dt0cm9dhy primary"><path class="yoqei553j"/><path class="xad6mo6lm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:list-pen-duo"} {...others} />);
}

export default Component;
