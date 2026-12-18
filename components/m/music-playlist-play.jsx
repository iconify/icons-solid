import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/avzl98b-s.css';
import '../../css/d/d030qj38v.css';
import '../../css/v/vnsop5_4w.css';
import '../../css/u/uodu7_brg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="avzl98b-s"/><path class="d030qj38v"/><path class="vnsop5_4w"/><path class="uodu7_brg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:music-playlist-play"} {...others} />);
}

export default Component;
