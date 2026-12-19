import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fzn7rot1v.css';
import '../../css/x/xih_1zupq.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/q/qtl-jr29n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fzn7rot1v"/><path class="xih_1zupq"/><path class="chm_0_mrt"/><path class="qtl-jr29n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-6-bulk"} {...others} />);
}

export default Component;
