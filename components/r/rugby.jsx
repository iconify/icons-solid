import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d4qhswbne.css';
import '../../css/s/shfv0o6os.css';
import '../../css/h/hd2p38nkh.css';
import '../../css/w/waz5jebob.css';
import '../../css/f/f8sa-29dd.css';
import '../../css/u/u1njjr6hr.css';
import '../../css/a/a54uhlvth.css';
import '../../css/u/u52jwce0g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d4qhswbne wm-shadow"/><path class="shfv0o6os wm-k"/><path class="hd2p38nkh wm-k"/><path class="waz5jebob wm-k"/><path class="f8sa-29dd wm-k"/><path class="u1njjr6hr wm-k"/><path class="a54uhlvth wm-shine"/><path class="u52jwce0g wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:rugby"} {...others} />);
}

export default Component;
