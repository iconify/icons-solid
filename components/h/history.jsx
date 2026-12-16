import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/i/iphkq2b6f.css';
import '../../css/b/b4dqskxtm.css';
import '../../css/i/ijl9-sfgo.css';
import '../../css/l/l0vw6bbge.css';
import '../../css/b/b8pj7sm8v.css';
import '../../css/g/gy51f92rt.css';
import '../../css/z/z7pl7-74l.css';
import '../../css/i/ipk9zhb2p.css';
import '../../css/y/y4kthebqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="iphkq2b6f wm-shadow"/><path class="b4dqskxtm wm-shadow"/><circle class="ijl9-sfgo wm-shadow"/><circle class="l0vw6bbge wm-shadow"/><path class="b8pj7sm8v wm-k"/><path class="gy51f92rt wm-k"/><circle class="wm-shadow z7pl7-74l"/><circle class="ipk9zhb2p wm-k"/><path class="wm-a y4kthebqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:history"} {...others} />);
}

export default Component;
