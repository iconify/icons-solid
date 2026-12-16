import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jbc13cctw.css';
import '../../css/h/h_19y14di.css';
import '../../css/z/zu3iteb4a.css';
import '../../css/w/w2ov42b2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jbc13cctw"/><path class="h_19y14di wm-shine"/><path class="wm-k zu3iteb4a"/><path class="w2ov42b2v wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:volleyball"} {...others} />);
}

export default Component;
