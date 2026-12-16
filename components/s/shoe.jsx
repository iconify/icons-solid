import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ia7fdr5gz.css';
import '../../css/v/v_qm95b6t.css';
import '../../css/d/dswqxcz0v.css';
import '../../css/k/ka6mckfgp.css';
import '../../css/z/z54a9ic7h.css';
import '../../css/v/vl_qp5_fw.css';
import '../../css/r/r_p6l9auo.css';
import '../../css/c/crc-it3xs.css';
import '../../css/f/fmdj1-ejv.css';
import '../../css/a/a_t73cc8f.css';
import '../../css/r/rulydqb5k.css';
import '../../css/k/k84924fmh.css';
import '../../css/x/xk7d9ow4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ia7fdr5gz"/><path class="v_qm95b6t"/><path class="dswqxcz0v"/><path class="ka6mckfgp"/><path class="z54a9ic7h"/><path class="vl_qp5_fw"/><path class="r_p6l9auo wm-shine"/><path class="crc-it3xs wm-k"/><path class="fmdj1-ejv wm-k"/><path class="a_t73cc8f wm-a"/><path class="rulydqb5k"/><path class="k84924fmh"/><path class="wm-shine xk7d9ow4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shoe"} {...others} />);
}

export default Component;
