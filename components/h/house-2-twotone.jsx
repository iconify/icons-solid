import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/l/lpxe8mokt.css';
import '../../css/i/i7ny1hb1n.css';
import '../../css/s/solngqbbq.css';
import '../../css/t/tviftwbbu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="lpxe8mokt"/><path class="i7ny1hb1n"/><path class="solngqbbq"/><path class="tviftwbbu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-2-twotone"} {...others} />);
}

export default Component;
