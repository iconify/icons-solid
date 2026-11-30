import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ioeul3y3v.css';
import '../../css/c/cz86owbqn.css';
import '../../css/e/er5zrh0nz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ioeul3y3v"/><path class="cz86owbqn"/><path class="er5zrh0nz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-branch"} {...others} />);
}

export default Component;
