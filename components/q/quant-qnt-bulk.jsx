import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pveg2ygft.css';
import '../../css/q/qz2yg1s-s.css';
import '../../css/l/l90_ie18g.css';
import '../../css/j/jnredtbat.css';
import '../../css/e/e029webnu.css';
import '../../css/h/hn194g35o.css';
import '../../css/k/kh532mb7w.css';
import '../../css/n/nzzxp-ekq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pveg2ygft"/><path class="qz2yg1s-s"/><path class="l90_ie18g"/><path class="jnredtbat"/><path class="e029webnu"/><path class="hn194g35o"/><path class="kh532mb7w"/><path class="nzzxp-ekq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quant-qnt-bulk"} {...others} />);
}

export default Component;
