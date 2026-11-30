import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lbdidybwf.css';
import '../../css/l/l0zc9ibud.css';
import '../../css/l/l1jjkky7x.css';
import '../../css/o/ogqzkovor.css';
import '../../css/a/aha413bwg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lbdidybwf"/><path class="lbdidybwf"/><path class="l0zc9ibud"/><path class="l1jjkky7x"/><path class="ogqzkovor"/><path class="aha413bwg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:backpack-duotone"} {...others} />);
}

export default Component;
