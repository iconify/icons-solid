import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ccpqbwb0d.css';
import '../../css/y/yrejqubfg.css';
import '../../css/d/d8qsd4bkr.css';
import '../../css/x/xx5e0mbpd.css';
import '../../css/p/pw83jzbzf.css';
import '../../css/v/vw4-67nfn.css';
import '../../css/x/xjxoqwg-f.css';
import '../../css/n/nuwo8tbwh.css';
import '../../css/t/t357e_b0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ccpqbwb0d wm-shadow"/><path class="wm-shadow yrejqubfg"/><path class="d8qsd4bkr"/><path class="xx5e0mbpd"/><path class="pw83jzbzf"/><path class="vw4-67nfn"/><path class="xjxoqwg-f"/><path class="nuwo8tbwh"/><path class="t357e_b0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:bed-single"} {...others} />);
}

export default Component;
