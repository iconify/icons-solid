import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kqsimob_r.css';
import '../../css/s/s5yxhqbrc.css';
import '../../css/y/yipfvmb5n.css';
import '../../css/x/xi1nvti3r.css';
import '../../css/x/xs2t7oorf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="kqsimob_r"/><path class="s5yxhqbrc wm-k"/><path class="wm-k yipfvmb5n"/><path class="wm-a xi1nvti3r"/><path class="wm-s xs2t7oorf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:door-lock-sketch"} {...others} />);
}

export default Component;
