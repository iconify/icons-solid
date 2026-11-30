import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wj7fc-bap.css';
import '../../css/z/zxjtai3qa.css';
import '../../css/b/bapextbar.css';
import '../../css/l/l-52ecb-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wj7fc-bap"/><path class="zxjtai3qa"/><path class="bapextbar"/><path class="l-52ecb-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:braces-duotone"} {...others} />);
}

export default Component;
