import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qp43g69gd.css';
import '../../css/w/wym2g7bgx.css';
import '../../css/l/lqiixburs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qp43g69gd"/><path class="wm-a wym2g7bgx"/><path class="lqiixburs wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hot-dog"} {...others} />);
}

export default Component;
