import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/rafjvdxaw.css';
import '../../css/b/b9nktyb0u.css';
import '../../css/c/c_yq9tbul.css';
import '../../css/x/xis68psnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="rafjvdxaw"/><path class="b9nktyb0u"/><path class="c_yq9tbul"/><path class="xis68psnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:forest-duotone"} {...others} />);
}

export default Component;
