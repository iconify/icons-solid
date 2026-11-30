import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tex5rw-bk.css';
import '../../css/j/jwv7csbug.css';
import '../../css/m/m12ieqboz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tex5rw-bk"/><path class="jwv7csbug"/><path class="m12ieqboz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wallet-minimal-duotone"} {...others} />);
}

export default Component;
