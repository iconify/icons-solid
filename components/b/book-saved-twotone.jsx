import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ox91w_b_c.css';
import '../../css/f/fluf7fb9x.css';
import '../../css/l/lnzjt3oyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ox91w_b_c"/><path class="fluf7fb9x"/><path class="lnzjt3oyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-saved-twotone"} {...others} />);
}

export default Component;
