import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vs4kybcho.css';
import '../../css/q/qbncdtbra.css';
import '../../css/v/v0mct0bdy.css';
import '../../css/q/qiulozb1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vs4kybcho"/><path class="qbncdtbra wm-a"/><path class="v0mct0bdy wm-k"/><path class="qiulozb1q wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-heart-sketch"} {...others} />);
}

export default Component;
