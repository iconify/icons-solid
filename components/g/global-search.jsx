import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cwja6xb3w.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/z/z_89i4ujb.css';
import '../../css/m/mbf_x7brg.css';
import '../../css/c/cj5f1exoy.css';
import '../../css/a/aihk9ubmu.css';
import '../../css/t/t5m_yob1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cwja6xb3w"/><path class="wqk_u-fqd"/><path class="z_89i4ujb"/><path class="mbf_x7brg"/><path class="cj5f1exoy"/><path class="aihk9ubmu"/><path class="t5m_yob1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:global-search"} {...others} />);
}

export default Component;
