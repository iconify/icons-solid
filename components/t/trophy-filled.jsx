import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s27vb1zwq.css';
import '../../css/f/f5q372mbj.css';
import '../../css/q/qyk0ekbkh.css';
import '../../css/j/jk6hjnbif.css';
import '../../css/j/ji71jccen.css';
import '../../css/r/r7ao24n4h.css';
import '../../css/z/zus3k94wd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s27vb1zwq"/><path class="f5q372mbj"/><path class="qyk0ekbkh"/><path class="jk6hjnbif"/><path class="ji71jccen"/><path class="r7ao24n4h"/><path class="zus3k94wd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trophy-filled"} {...others} />);
}

export default Component;
