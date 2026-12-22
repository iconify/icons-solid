import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n_m64nbxh.css';
import '../../css/b/b4zo6abmc.css';
import '../../css/r/rev0xrnph.css';
import '../../css/x/xut5wnb7h.css';
import '../../css/u/uwnkxdres.css';
import '../../css/z/zao988bgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="n_m64nbxh"/><path class="b4zo6abmc"/><path class="rev0xrnph"/><path class="xut5wnb7h"/><path class="uwnkxdres"/><path class="zao988bgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:git-pull-request-closed"} {...others} />);
}

export default Component;
