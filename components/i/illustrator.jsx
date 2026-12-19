import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hzw9amucq.css';
import '../../css/z/zpd7vkb3b.css';
import '../../css/p/pqoej7s6p.css';
import '../../css/f/finqymbdi.css';
import '../../css/i/ixvube-2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hzw9amucq"/><path class="zpd7vkb3b"/><path class="pqoej7s6p"/><path class="finqymbdi"/><path class="ixvube-2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:illustrator"} {...others} />);
}

export default Component;
