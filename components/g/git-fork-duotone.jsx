import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fc5dx3bod.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/c/cz86owbqn.css';
import '../../css/m/m-cq36plb.css';
import '../../css/r/rrzohjbez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fc5dx3bod"/><path class="z1_2f3d9v"/><path class="cz86owbqn"/><path class="m-cq36plb"/><path class="rrzohjbez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-fork-duotone"} {...others} />);
}

export default Component;
