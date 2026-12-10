import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dwuudkbbv.css';
import '../../css/j/j3w-a3rpo.css';
import '../../css/i/i1klsnbtp.css';
import '../../css/c/cu9zodbna.css';
import '../../css/w/wogcn_b2x.css';
import '../../css/p/pyc69lyyc.css';
import '../../css/i/ito59yllh.css';
import '../../css/d/d0i4kcbuc.css';
import '../../css/e/etc2wpcfj.css';
import '../../css/q/qprf2cbtc.css';
import '../../css/c/cylw6v-iw.css';
import '../../css/f/fqng5-bsk.css';
import '../../css/i/i0qihcc6t.css';
import '../../css/s/sysmy-boy.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="dwuudkbbv"/><path class="j3w-a3rpo"/><path class="i1klsnbtp"/><path class="cu9zodbna"/><path class="wogcn_b2x"/><path class="pyc69lyyc"/><path class="ito59yllh"/><path class="d0i4kcbuc"/><path class="etc2wpcfj"/><path class="qprf2cbtc"/><path class="cylw6v-iw"/><path class="fqng5-bsk"/><path class="i0qihcc6t"/><path class="sysmy-boy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gu-4x3"} {...others} />);
}

export default Component;
