import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/l/lpxe8mokt.css';
import '../../css/g/g6ufl2-es.css';
import '../../css/c/c_cvvu0vo.css';
import '../../css/c/cs6_dfbed.css';
import '../../css/z/z4o11r8vb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="lpxe8mokt"/><path class="g6ufl2-es"/><path class="c_cvvu0vo"/><path class="cs6_dfbed"/><path class="z4o11r8vb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house"} {...others} />);
}

export default Component;
