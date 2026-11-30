import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uutsf0bqv.css';
import '../../css/l/l06pu2pxr.css';
import '../../css/p/p4yjakl6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uutsf0bqv"/><path class="l06pu2pxr"/><path class="p4yjakl6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vibrate"} {...others} />);
}

export default Component;
