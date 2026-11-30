import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fucz2bjlj.css';
import '../../css/f/fdg3ugbpt.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/h/h7i_lgrlt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fucz2bjlj"/><path class="fdg3ugbpt"/><path class="d5t4g0b0x"/><path class="h7i_lgrlt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scale-3d-duotone"} {...others} />);
}

export default Component;
