import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzrge2b_b.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tb_k7aqfg.css';
import '../../css/t/thdvuq_bc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bzrge2b_b"/><g class="n52mgrb1s"><path class="tb_k7aqfg"/><path class="thdvuq_bc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:database-twotone"} {...others} />);
}

export default Component;
