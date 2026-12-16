import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/psob7xbsm.css';
import '../../css/f/f2ak7-5gi.css';
import '../../css/z/zoc2rc3nf.css';
import '../../css/n/nk3__d1kb.css';
import '../../css/k/ke7d6xbuc.css';
import '../../css/x/xt92fd6te.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="psob7xbsm"/><path class="f2ak7-5gi"/><path class="wm-shine zoc2rc3nf"/><path class="nk3__d1kb wm-k"/><path class="ke7d6xbuc wm-a"/><path class="wm-deco xt92fd6te"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:address-book"} {...others} />);
}

export default Component;
