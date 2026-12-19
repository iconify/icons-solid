import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/q/qgrimuboi.css';
import '../../css/b/b8wbd4b1a.css';
import '../../css/o/o8zjnebjd.css';
import '../../css/z/zyxqnrbsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="qgrimuboi"/><path class="b8wbd4b1a"/><path class="o8zjnebjd"/><path class="zyxqnrbsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-video-audio-image-outline"} {...others} />);
}

export default Component;
