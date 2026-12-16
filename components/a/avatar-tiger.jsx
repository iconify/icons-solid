import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/y3rfirbra.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/i/i868m9inp.css';
import '../../css/s/siw-bibdv.css';
import '../../css/v/vj1bmm--s.css';
import '../../css/a/a0o9nky4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="y3rfirbra"/><path class="kn21p-bsc"/><path class="i868m9inp wm-shine"/><path class="siw-bibdv wm-k"/><path class="vj1bmm--s wm-a"/><path class="a0o9nky4v wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-tiger"} {...others} />);
}

export default Component;
