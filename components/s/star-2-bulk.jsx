import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gcyik7hxi.css';
import '../../css/w/wwnuuv3es.css';
import '../../css/a/a4gwbj0vf.css';
import '../../css/n/nizxmvr0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gcyik7hxi"/><path class="wwnuuv3es"/><path class="a4gwbj0vf"/><path class="nizxmvr0l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-2-bulk"} {...others} />);
}

export default Component;
