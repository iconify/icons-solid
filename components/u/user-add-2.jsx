import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/prx551bsr.css';
import '../../css/p/pa0qzh1rt.css';
import '../../css/x/xj34s6hry.css';
import '../../css/u/u_qo_pl_o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="prx551bsr"/><path class="pa0qzh1rt"/><path class="xj34s6hry"/><path class="u_qo_pl_o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-add-2"} {...others} />);
}

export default Component;
