import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e0sfeqbod.css';
import '../../css/l/lqgsg9bmz.css';
import '../../css/k/kdmh2jbsh.css';
import '../../css/c/cnl0pfbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e0sfeqbod"/><path class="lqgsg9bmz wm-a"/><path class="kdmh2jbsh"/><path class="cnl0pfbsc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trending-up-down-duo"} {...others} />);
}

export default Component;
