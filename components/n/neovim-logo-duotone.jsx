import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/luh_zqmss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="luh_zqmss"/><path class="luh_zqmss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:neovim-logo-duotone"} {...others} />);
}

export default Component;
