import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/w0z479bro.css';
import '../../css/i/ixw7lfekk.css';
import '../../css/a/apode92xk.css';
import '../../css/b/b6zed4bcr.css';
import '../../css/q/qlyhy6wiv.css';
import '../../css/v/vqux-bcoy.css';
import '../../css/t/t1jlpxc-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="w0z479bro"/><path class="ixw7lfekk wm-s"/><path class="apode92xk wm-shine"/><path class="b6zed4bcr wm-k"/><path class="qlyhy6wiv wm-a"/><path class="vqux-bcoy wm-s"/><path class="t1jlpxc-z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:clipboard-pen"} {...others} />);
}

export default Component;
