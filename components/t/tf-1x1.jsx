import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hvmmcsblw.css';
import '../../css/j/j15ty4b9p.css';
import '../../css/c/ckozgvb-j.css';
import '../../css/i/it_c-mv2m.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/g/gnro_ccuj.css';
import '../../css/v/vinp-6b0l.css';
import '../../css/k/kwemo8brl.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hvmmcsblw"/><path class="j15ty4b9p"/><path class="ckozgvb-j"/><path class="it_c-mv2m"/><g class="n1mjunbsu"><path class="gnro_ccuj"/><path class="vinp-6b0l"/><path class="kwemo8brl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tf-1x1"} {...others} />);
}

export default Component;
