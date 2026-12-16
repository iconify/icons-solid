import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/y8iq0v_ey.css';
import '../../css/y/yjyqtluze.css';
import '../../css/m/mwg9fcbwq.css';
import '../../css/n/ncjx5wr3p.css';
import '../../css/w/wd11z7_bx.css';
import '../../css/w/wrqbbdcwi.css';
import '../../css/r/rsa4zwidh.css';
import '../../css/q/qvvzwfjie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="y8iq0v_ey"/><path class="yjyqtluze"/><path class="mwg9fcbwq wm-shine"/><path class="ncjx5wr3p wm-k"/><path class="wd11z7_bx wm-a"/><path class="wrqbbdcwi"/><path class="rsa4zwidh"/><path class="qvvzwfjie wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:taco"} {...others} />);
}

export default Component;
