import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/topcywbuo.css';
import '../../css/u/utu_o_b1a.css';
import '../../css/z/zx7cympeo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="topcywbuo"/><path class="utu_o_b1a"/><path class="zx7cympeo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-symlink-duotone"} {...others} />);
}

export default Component;
