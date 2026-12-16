import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/n/nypky9y5u.css';
import '../../css/w/w1a495d8g.css';
import '../../css/j/j3o__wbqa.css';
import '../../css/a/a6984hu0o.css';
import '../../css/v/va7g2nblj.css';
import '../../css/n/nnwd-0klq.css';
import '../../css/e/eq4ya3l2v.css';
import '../../css/d/dt3__qb1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="nypky9y5u wm-s"/><path class="w1a495d8g wm-s"/><path class="j3o__wbqa wm-shadow"/><path class="a6984hu0o wm-shadow"/><path class="va7g2nblj wm-shadow"/><path class="nnwd-0klq wm-k"/><path class="eq4ya3l2v wm-a"/><path class="dt3__qb1w wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:remote-control"} {...others} />);
}

export default Component;
