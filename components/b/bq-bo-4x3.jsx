import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/v/viucibbiu.css';
import '../../css/y/yoklmgz2e.css';
import '../../css/e/ejabyfb4b.css';
import '../../css/e/es-7hn3di.css';
import '../../css/n/nfar_epkv.css';
import '../../css/m/md65jebwg.css';
import '../../css/g/g45f7w_lx.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="viucibbiu"/><path class="yoklmgz2e"/><g transform="translate(177.8 206.7)scale(2.37037)" class="ejabyfb4b"><path class="es-7hn3di"/><circle class="nfar_epkv"/><circle class="md65jebwg"/><path class="g45f7w_lx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bq-bo-4x3"} {...others} />);
}

export default Component;
