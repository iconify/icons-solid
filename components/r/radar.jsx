import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/ajpxppb9q.css';
import '../../css/i/i07g9cbiy.css';
import '../../css/g/gcb2kr7ki.css';
import '../../css/a/a032glb1x.css';
import '../../css/p/p8tjxbt3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ajpxppb9q"/><path class="i07g9cbiy"/><path class="gcb2kr7ki wm-shine"/><path class="a032glb1x wm-k"/><path class="p8tjxbt3o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:radar"} {...others} />);
}

export default Component;
