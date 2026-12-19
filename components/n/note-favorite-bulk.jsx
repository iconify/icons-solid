import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u25aopbzy.css';
import '../../css/b/bmkenk5-r.css';
import '../../css/x/x4fkmubwe.css';
import '../../css/j/j9oze8cld.css';
import '../../css/d/djbbknb6b.css';
import '../../css/b/bc3acx4ak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u25aopbzy"/><path class="bmkenk5-r"/><path class="x4fkmubwe"/><path class="j9oze8cld"/><path class="djbbknb6b"/><path class="bc3acx4ak"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-favorite-bulk"} {...others} />);
}

export default Component;
