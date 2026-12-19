import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gbspqdnqb.css';
import '../../css/c/c9adcwi5p.css';
import '../../css/f/f3dxeebjm.css';
import '../../css/a/ak2f73bzt.css';
import '../../css/p/px56v2cyh.css';
import '../../css/i/i58vyeb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gbspqdnqb"/><path class="c9adcwi5p"/><path class="f3dxeebjm"/><path class="ak2f73bzt"/><path class="px56v2cyh"/><path class="i58vyeb_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-slash-bulk"} {...others} />);
}

export default Component;
