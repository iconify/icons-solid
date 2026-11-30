import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/my_xd8bea.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/k/k3q5k9c3e.css';
import '../../css/d/d_6cxy7fp.css';
import '../../css/r/r7dkfinld.css';
import '../../css/l/l4ex_ybmo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="my_xd8bea"/><path class="n73pbuwgr"/><path class="apiw5qbyf"/><path class="k3q5k9c3e"/><path class="d_6cxy7fp"/><path class="r7dkfinld"/><path class="l4ex_ybmo"/><path class="n73pbuwgr"/><path class="apiw5qbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-search-duotone"} {...others} />);
}

export default Component;
