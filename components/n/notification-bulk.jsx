import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qfuuhrblh.css';
import '../../css/z/zxqxu6bol.css';
import '../../css/a/apkiv1b5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qfuuhrblh"/><path class="zxqxu6bol"/><path class="apkiv1b5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-bulk"} {...others} />);
}

export default Component;
