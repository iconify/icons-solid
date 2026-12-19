import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yrppnzjuq.css';
import '../../css/n/n3dy4vowi.css';
import '../../css/s/sc28db53u.css';
import '../../css/v/vnh4agwvn.css';
import '../../css/a/akyzlcbtl.css';
import '../../css/z/zr9zcmx3x.css';
import '../../css/c/czxttmbov.css';
import '../../css/l/lkgpj0b9t.css';
import '../../css/m/muii3ubsw.css';
import '../../css/l/lsooxem7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yrppnzjuq"/><path class="n3dy4vowi"/><path class="sc28db53u"/><path class="vnh4agwvn"/><path class="akyzlcbtl"/></g><path class="zr9zcmx3x"/><path class="czxttmbov"/><path class="lkgpj0b9t"/><path class="muii3ubsw"/><path class="lsooxem7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ram-2-duotone"} {...others} />);
}

export default Component;
