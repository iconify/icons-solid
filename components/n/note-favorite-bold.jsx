import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ibb0zbc2e.css';
import '../../css/j/jt__t-b3i.css';
import '../../css/d/derm-0biu.css';
import '../../css/u/uz4zxybxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ibb0zbc2e"/><path class="jt__t-b3i"/><path class="derm-0biu"/><path class="uz4zxybxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-favorite-bold"} {...others} />);
}

export default Component;
