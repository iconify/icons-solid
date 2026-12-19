import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ow86d7rmj.css';
import '../../css/w/wakkbha5e.css';
import '../../css/i/igb3a5bhh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ow86d7rmj"/><path class="wakkbha5e"/><path class="igb3a5bhh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-down-bulk"} {...others} />);
}

export default Component;
