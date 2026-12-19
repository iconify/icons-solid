import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/zvzbm6brk.css';
import '../../css/a/alk4_j1nk.css';
import '../../css/b/b_-zlqbuc.css';
import '../../css/a/aa4kl2b4t.css';
import '../../css/f/fqn3g7vwl.css';
import '../../css/u/uq8qj6g_o.css';
import '../../css/z/z8r4y42lw.css';
import '../../css/i/iwflwnbwk.css';
import '../../css/u/ux3_inbzz.css';
import '../../css/n/na_rspayz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="zvzbm6brk"/><path class="alk4_j1nk"/><path class="b_-zlqbuc"/></g><path class="aa4kl2b4t"/><path class="fqn3g7vwl"/><path class="uq8qj6g_o"/><path class="z8r4y42lw"/><path class="iwflwnbwk"/><path class="ux3_inbzz"/><path class="na_rspayz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:qr-code-bulk"} {...others} />);
}

export default Component;
