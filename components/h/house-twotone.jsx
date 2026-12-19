import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/l/lpxe8mokt.css';
import '../../css/f/f0lvdcc0x.css';
import '../../css/n/n1fz7j-0c.css';
import '../../css/i/ih5d9s1rs.css';
import '../../css/z/z4o11r8vb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="lpxe8mokt"/><path class="f0lvdcc0x"/><path class="n1fz7j-0c"/><path class="ih5d9s1rs"/><path class="z4o11r8vb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-twotone"} {...others} />);
}

export default Component;
