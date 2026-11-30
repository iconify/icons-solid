import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/az6smgbdd.css';
import '../../css/c/cpufpoz9c.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/y/yxy7ourvc.css';
import '../../css/m/mg83j5sxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="az6smgbdd"/><path class="cpufpoz9c"/><path class="boz1ay-3b"/><path class="yxy7ourvc"/><path class="mg83j5sxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-x-corner-duotone"} {...others} />);
}

export default Component;
