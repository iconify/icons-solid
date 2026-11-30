import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ed9a8lxrw.css';
import '../../css/f/f59de05vm.css';
import '../../css/m/m91it7bsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ed9a8lxrw"/><path class="f59de05vm"/><path class="m91it7bsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-big-up-dash-filled"} {...others} />);
}

export default Component;
