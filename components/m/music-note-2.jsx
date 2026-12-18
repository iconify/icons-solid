import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u88vfxbxo.css';
import '../../css/i/iq5qkp0kz.css';
import '../../css/n/nm-o6obpo.css';
import '../../css/b/bpgi8bbwx.css';
import '../../css/e/et57j6sqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u88vfxbxo"/><path class="iq5qkp0kz"/><path class="nm-o6obpo"/><path class="bpgi8bbwx"/><path class="et57j6sqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:music-note-2"} {...others} />);
}

export default Component;
