import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uenju7b2t.css';
import '../../css/p/pd4nzrgpn.css';
import '../../css/z/z-ywax08j.css';
import '../../css/n/ngg673olr.css';
import '../../css/l/lisx4xbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uenju7b2t"/><path class="pd4nzrgpn wm-shine"/><path class="wm-k z-ywax08j"/><path class="ngg673olr wm-a"/><path class="lisx4xbvx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:gem"} {...others} />);
}

export default Component;
