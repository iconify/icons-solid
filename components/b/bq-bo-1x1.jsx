import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/s/s1810nohf.css';
import '../../css/m/mnfzd7blf.css';
import '../../css/e/ejabyfb4b.css';
import '../../css/e/es-7hn3di.css';
import '../../css/n/nfar_epkv.css';
import '../../css/m/md65jebwg.css';
import '../../css/g/g45f7w_lx.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="s1810nohf"/><path class="mnfzd7blf"/><g transform="translate(142.2 220.4)scale(1.8963)" class="ejabyfb4b"><path class="es-7hn3di"/><circle class="nfar_epkv"/><circle class="md65jebwg"/><path class="g45f7w_lx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bq-bo-1x1"} {...others} />);
}

export default Component;
