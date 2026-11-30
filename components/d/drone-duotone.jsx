import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/usyf8dbev.css';
import '../../css/n/n7unv4ipd.css';
import '../../css/o/oaj1ecbce.css';
import '../../css/z/znakeibcb.css';
import '../../css/a/a4rx8bb1b.css';
import '../../css/r/r4czkh-2v.css';
import '../../css/c/co4wmac9v.css';
import '../../css/b/beg06g4jv.css';
import '../../css/v/v3hqq4ews.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="usyf8dbev"/><path class="n7unv4ipd"/><path class="oaj1ecbce"/><path class="znakeibcb"/><path class="a4rx8bb1b"/><path class="r4czkh-2v"/><path class="co4wmac9v"/><path class="beg06g4jv"/><path class="v3hqq4ews"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:drone-duotone"} {...others} />);
}

export default Component;
