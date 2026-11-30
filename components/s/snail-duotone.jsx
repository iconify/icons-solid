import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vpyuvuc1x.css';
import '../../css/r/rjmf21bgm.css';
import '../../css/y/yt8h8efkc.css';
import '../../css/d/dgqcg4d3a.css';
import '../../css/d/d-9gzyk3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vpyuvuc1x"/><path class="rjmf21bgm"/><path class="vpyuvuc1x"/><path class="yt8h8efkc"/><path class="dgqcg4d3a"/><path class="d-9gzyk3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:snail-duotone"} {...others} />);
}

export default Component;
