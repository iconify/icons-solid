import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jb32wrwin.css';
import '../../css/e/e3todobue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="jb32wrwin"/><path class="e3todobue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:award-2"} {...others} />);
}

export default Component;
