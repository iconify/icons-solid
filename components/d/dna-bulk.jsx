import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u6f3nxbaf.css';
import '../../css/a/a_28jrnso.css';
import '../../css/b/bdv4x0bvr.css';
import '../../css/x/xvabgurha.css';
import '../../css/a/a8v0hibdz.css';
import '../../css/f/fv8fg4b2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="u6f3nxbaf"/><path class="a_28jrnso"/><path class="bdv4x0bvr"/><path class="xvabgurha"/></g><path class="a8v0hibdz"/><path class="fv8fg4b2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dna-bulk"} {...others} />);
}

export default Component;
