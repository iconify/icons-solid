import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ef3wptbng.css';
import '../../css/g/gf-9t4bmg.css';
import '../../css/m/m1-9n3ogu.css';
import '../../css/b/bkgka-bhn.css';
import '../../css/i/ig9zoib1t.css';
import '../../css/q/q8u_febmq.css';
import '../../css/e/ez-s78lbv.css';
import '../../css/b/bd4_kcy7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ef3wptbng"/><path class="gf-9t4bmg"/><path class="m1-9n3ogu wm-shine"/><path class="bkgka-bhn wm-k"/><path class="ig9zoib1t wm-a"/><path class="q8u_febmq"/><path class="ez-s78lbv"/><path class="bd4_kcy7r wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:vacuum"} {...others} />);
}

export default Component;
