import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xi8rysb6o.css';
import '../../css/i/i99348b0z.css';
import '../../css/z/zy-fzpuuq.css';
import '../../css/v/v376v723u.css';
import '../../css/n/nh-0e_bol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xi8rysb6o"/><path class="i99348b0z wm-shine"/><path class="wm-k zy-fzpuuq"/><path class="v376v723u wm-a"/><path class="nh-0e_bol wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:plum-blossom"} {...others} />);
}

export default Component;
