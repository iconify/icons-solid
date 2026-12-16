import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xnf4zhbbv.css';
import '../../css/s/s_3q3bbsd.css';
import '../../css/w/we1tu4_rp.css';
import '../../css/c/cg76yfbuy.css';
import '../../css/q/qp6p7cc8d.css';
import '../../css/d/dpfluab-g.css';
import '../../css/l/ljexqf-hi.css';
import '../../css/z/z3d4rpbze.css';
import '../../css/u/u6r1mbbwb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xnf4zhbbv"/><path class="s_3q3bbsd wm-s"/><path class="we1tu4_rp"/><path class="cg76yfbuy wm-shine"/><path class="qp6p7cc8d wm-k"/><path class="dpfluab-g wm-a"/><path class="ljexqf-hi wm-s"/><path class="z3d4rpbze"/><path class="u6r1mbbwb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-pen"} {...others} />);
}

export default Component;
