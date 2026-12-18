import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fle2a4nkd.css';
import '../../css/b/b7ywwrbmm.css';
import '../../css/j/jwka3ybyd.css';
import '../../css/w/w8i0sccwf.css';
import '../../css/t/tiwlr1b1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fle2a4nkd"/><path class="b7ywwrbmm"/><path class="jwka3ybyd"/><path class="w8i0sccwf"/><path class="tiwlr1b1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bot"} {...others} />);
}

export default Component;
