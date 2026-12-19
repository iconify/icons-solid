import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c7u_39oko.css';
import '../../css/c/cduyxcb0r.css';
import '../../css/a/a9jczcbei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c7u_39oko"/><path class="cduyxcb0r"/><path class="a9jczcbei"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-music-outline"} {...others} />);
}

export default Component;
