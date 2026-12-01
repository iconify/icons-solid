import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jxoiozbwd.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xuc3pbbar.css';
import '../../css/o/oe53t1v0c.css';
import '../../css/l/l8ao4lz0b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jxoiozbwd secondary"/><g class="dt0cm9dhy primary"><path class="xuc3pbbar"/><path class="oe53t1v0c"/><path class="l8ao4lz0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:shuttlecock-duo"} {...others} />);
}

export default Component;
