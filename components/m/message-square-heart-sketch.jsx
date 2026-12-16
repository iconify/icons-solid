import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qavwiobmf.css';
import '../../css/x/x0q1qj6ny.css';
import '../../css/e/ertd7by_j.css';
import '../../css/n/npqxnldat.css';
import '../../css/r/rv0yn2boy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qavwiobmf"/><path class="wm-k x0q1qj6ny"/><path class="ertd7by_j wm-a"/><path class="npqxnldat wm-k"/><path class="rv0yn2boy wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-square-heart-sketch"} {...others} />);
}

export default Component;
