import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lrun2fb7z.css';
import '../../css/e/el0adrk2r.css';
import '../../css/p/pzd7bbsli.css';
import '../../css/x/xzathbbic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lrun2fb7z"/><path class="el0adrk2r"/><path class="pzd7bbsli"/><path class="xzathbbic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:search-duotone"} {...others} />);
}

export default Component;
