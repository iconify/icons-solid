import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_h9f9bsb.css';
import '../../css/f/fb9bidc5z.css';
import '../../css/u/u8gkuv4uz.css';
import '../../css/f/fpvldyxst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_h9f9bsb"/><path class="fb9bidc5z"/><path class="u8gkuv4uz"/><path class="fpvldyxst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:video-playlist"} {...others} />);
}

export default Component;
