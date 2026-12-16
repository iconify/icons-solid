import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nz3oscbtn.css';
import '../../css/o/owzz4skmh.css';
import '../../css/l/l4hfyxb5v.css';
import '../../css/g/gwn-nzbgp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nz3oscbtn"/><path class="owzz4skmh wm-shine"/><path class="l4hfyxb5v wm-k"/><path class="gwn-nzbgp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:presentation"} {...others} />);
}

export default Component;
