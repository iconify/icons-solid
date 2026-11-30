import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q_ucop73z.css';
import '../../css/t/tssdbeb6i.css';
import '../../css/u/uorwfzbbu.css';
import '../../css/p/pp4t7pblm.css';
import '../../css/g/gev1lxbdg.css';
import '../../css/t/tp4iqybup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q_ucop73z"/><path class="tssdbeb6i"/><path class="uorwfzbbu"/><path class="pp4t7pblm"/><path class="gev1lxbdg"/><path class="tp4iqybup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:croissant-filled"} {...others} />);
}

export default Component;
