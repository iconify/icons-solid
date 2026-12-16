import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/w6zklxbxd.css';
import '../../css/u/u51a4h0oj.css';
import '../../css/k/kx5zw6b3e.css';
import '../../css/h/hl38frb_j.css';
import '../../css/t/t_aua3b6e.css';
import '../../css/j/js95ngbhb.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="w6zklxbxd wm-shadow"/><path class="u51a4h0oj"/><path class="kx5zw6b3e"/><path class="hl38frb_j"/><path class="t_aua3b6e"/><path class="js95ngbhb"/><path class="v0eyaibau wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:pencil-off"} {...others} />);
}

export default Component;
