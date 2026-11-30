import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/y/y8ozujb9x.css';
import '../../css/j/jeo255b8v.css';
import '../../css/e/er5zrh0nz.css';
import '../../css/v/vyrdb_1li.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="z1_2f3d9v"/><path class="y8ozujb9x"/><path class="jeo255b8v"/><path class="er5zrh0nz"/><path class="vyrdb_1li"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scissors-duotone"} {...others} />);
}

export default Component;
