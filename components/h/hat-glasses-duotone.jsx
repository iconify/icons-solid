import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/m_dsl4bzz.css';
import '../../css/u/u380obcxu.css';
import '../../css/k/k187sabpz.css';
import '../../css/q/quqxx_bvb.css';
import '../../css/q/qflh5uanp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="m_dsl4bzz"/><path class="u380obcxu"/><path class="k187sabpz"/><path class="quqxx_bvb"/><path class="qflh5uanp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hat-glasses-duotone"} {...others} />);
}

export default Component;
