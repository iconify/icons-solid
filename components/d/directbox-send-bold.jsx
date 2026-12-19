import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/t/tnuh3wb6q.css';
import '../../css/y/ydwvdjbpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v0wj94bqg"/><path class="tnuh3wb6q"/><path class="ydwvdjbpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-send-bold"} {...others} />);
}

export default Component;
