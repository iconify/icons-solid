import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pdd667beb.css';
import '../../css/d/dr3qc2fyh.css';
import '../../css/n/nz0hgac_o.css';
import '../../css/t/t8vencyvv.css';
import '../../css/e/etrggc-oh.css';
import '../../css/u/u4hzb7bfh.css';
import '../../css/l/lexorqofk.css';
import '../../css/b/b_oy35mxr.css';
import '../../css/u/ua-bgacmc.css';
import '../../css/c/cn5y09-yg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pdd667beb wm-shadow"/><path class="dr3qc2fyh wm-k"/><path class="nz0hgac_o wm-k"/><path class="t8vencyvv wm-k"/><path class="etrggc-oh wm-k"/><path class="u4hzb7bfh wm-k"/><path class="lexorqofk wm-shine"/><path class="b_oy35mxr wm-k"/><path class="ua-bgacmc wm-k"/><path class="cn5y09-yg wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:book-heart"} {...others} />);
}

export default Component;
