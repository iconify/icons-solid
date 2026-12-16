import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qs6kr4b9g.css';
import '../../css/n/ndnhj9y8s.css';
import '../../css/t/tq5vuacdx.css';
import '../../css/g/gvwssbbjd.css';
import '../../css/f/f_914ylnt.css';
import '../../css/x/xnypjnbxn.css';
import '../../css/p/p7giq1pcl.css';
import '../../css/s/ssioovbhi.css';
import '../../css/x/xgsdbrgnj.css';
import '../../css/e/egmrtqp9v.css';
import '../../css/p/pgsylfkts.css';
import '../../css/c/c-8d9hl7d.css';
import '../../css/j/j4n207z_c.css';
import '../../css/z/zgmdaybyp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qs6kr4b9g wm-shadow"/><path class="ndnhj9y8s wm-k"/><path class="tq5vuacdx wm-k"/><path class="gvwssbbjd wm-k"/><path class="f_914ylnt wm-k"/><path class="wm-k xnypjnbxn"/><path class="p7giq1pcl wm-k"/><path class="ssioovbhi wm-shine"/><path class="wm-k xgsdbrgnj"/><path class="egmrtqp9v wm-k"/><path class="pgsylfkts wm-k"/><path class="c-8d9hl7d wm-k"/><path class="j4n207z_c wm-k"/><path class="wm-a zgmdaybyp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:iron"} {...others} />);
}

export default Component;
