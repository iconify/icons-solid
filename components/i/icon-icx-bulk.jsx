import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5z5mjbqh.css';
import '../../css/a/a20j5qbnc.css';
import '../../css/a/ay3fovbvp.css';
import '../../css/h/hi7vs059r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w5z5mjbqh"/><path class="a20j5qbnc"/><path class="ay3fovbvp"/><path class="hi7vs059r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:icon-icx-bulk"} {...others} />);
}

export default Component;
