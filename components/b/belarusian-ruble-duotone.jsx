import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tmj0qns2f.css';
import '../../css/m/mcwtveu5e.css';
import '../../css/y/ywdbs_ety.css';
import '../../css/y/y7aztwbpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tmj0qns2f"/><path class="mcwtveu5e"/><path class="ywdbs_ety"/><path class="y7aztwbpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:belarusian-ruble-duotone"} {...others} />);
}

export default Component;
