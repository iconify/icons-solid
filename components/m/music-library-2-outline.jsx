import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x421_lb-x.css';
import '../../css/o/oxnrh9bbd.css';
import '../../css/u/ukd2cculz.css';
import '../../css/x/xjc9vk4dt.css';
import '../../css/x/xb7_24bsh.css';
import '../../css/a/aby54db-u.css';
import '../../css/x/xa67vackk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x421_lb-x"/><path class="oxnrh9bbd"/><path class="ukd2cculz"/><path class="xjc9vk4dt"/><path class="xb7_24bsh"/><path class="aby54db-u"/><path class="xa67vackk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-library-2-outline"} {...others} />);
}

export default Component;
