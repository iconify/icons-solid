import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zq9kip4cc.css';
import '../../css/b/bg09vebmq.css';
import '../../css/w/wq-xbpbje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zq9kip4cc"/><path class="bg09vebmq"/><path class="wq-xbpbje"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wifi-high"} {...others} />);
}

export default Component;
