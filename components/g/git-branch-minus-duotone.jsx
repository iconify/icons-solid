import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/ioeul3y3v.css';
import '../../css/o/ogac021hk.css';
import '../../css/c/cz86owbqn.css';
import '../../css/e/er5zrh0nz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ioeul3y3v"/><path class="ogac021hk"/><path class="cz86owbqn"/><path class="er5zrh0nz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-branch-minus-duotone"} {...others} />);
}

export default Component;
