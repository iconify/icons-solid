import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l7zx4zbpi.css';
import '../../css/b/bwbpdef7g.css';
import '../../css/k/kinup9bkr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="l7zx4zbpi wm-k"/><path class="bwbpdef7g wm-k"/><path class="kinup9bkr wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cupid-bow-sketch"} {...others} />);
}

export default Component;
