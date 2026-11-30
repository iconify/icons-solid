import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t_hl83buc.css';
import '../../css/y/yublfibgm.css';
import '../../css/l/lss-s8b_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t_hl83buc"/><path class="yublfibgm"/><path class="lss-s8b_a"/><path class="t_hl83buc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-code-duotone"} {...others} />);
}

export default Component;
