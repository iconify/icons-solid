import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lq81xlbti.css';
import '../../css/a/ahf3ssbiz.css';
import '../../css/w/wtufrubur.css';
import '../../css/i/iu7h15bca.css';
import '../../css/f/fzzgfprbu.css';
import '../../css/r/r6n2qvbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lq81xlbti"/><path class="ahf3ssbiz"/><path class="wtufrubur"/><path class="iu7h15bca"/><path class="fzzgfprbu"/><path class="r6n2qvbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-8-bold"} {...others} />);
}

export default Component;
