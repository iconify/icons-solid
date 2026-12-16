import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c3k32-waj.css';
import '../../css/g/g8i6o_bir.css';
import '../../css/q/qata3ccnq.css';
import '../../css/p/pl6uhm4xz.css';
import '../../css/n/nprzhbu1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c3k32-waj wm-k"/><path class="g8i6o_bir wm-k"/><path class="qata3ccnq wm-k"/><path class="pl6uhm4xz wm-k"/><path class="nprzhbu1m wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avatar-dino-sketch"} {...others} />);
}

export default Component;
