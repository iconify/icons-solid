import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sot6vkx7z.css';
import '../../css/r/r0irczb4c.css';
import '../../css/d/d0tdslk7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sot6vkx7z"/><path class="r0irczb4c"/><path class="d0tdslk7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-bulk"} {...others} />);
}

export default Component;
