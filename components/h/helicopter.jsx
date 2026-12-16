import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/orl89c6fb.css';
import '../../css/x/xwpkmrldv.css';
import '../../css/c/cm0d5wbfj.css';
import '../../css/j/jyduepbii.css';
import '../../css/t/t0pyyfz_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="orl89c6fb wm-shadow"/><path class="wm-k xwpkmrldv"/><path class="cm0d5wbfj wm-k"/><path class="jyduepbii wm-k"/><path class="t0pyyfz_q wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:helicopter"} {...others} />);
}

export default Component;
