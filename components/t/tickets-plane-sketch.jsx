import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uns1mcc0b.css';
import '../../css/c/c37rvmbtu.css';
import '../../css/m/mcxbl8b_y.css';
import '../../css/b/bk6y85-vc.css';
import '../../css/j/jvoi23wbq.css';
import '../../css/k/kyx7fcm3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="uns1mcc0b"/><path class="c37rvmbtu wm-k"/><path class="mcxbl8b_y wm-s"/><path class="bk6y85-vc wm-k"/><path class="jvoi23wbq wm-a"/><path class="kyx7fcm3b wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tickets-plane-sketch"} {...others} />);
}

export default Component;
