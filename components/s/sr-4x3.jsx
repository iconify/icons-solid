import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y_l_9t6ww.css';
import '../../css/z/zdk-q7blc.css';
import '../../css/e/e7h8onbzy.css';
import '../../css/l/l_6g95bgy.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y_l_9t6ww"/><path class="zdk-q7blc"/><path class="e7h8onbzy"/><path class="l_6g95bgy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sr-4x3"} {...others} />);
}

export default Component;
