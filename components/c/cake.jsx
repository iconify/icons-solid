import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l-yd41bok.css';
import '../../css/w/whx9d-dzy.css';
import '../../css/q/qgyl-l-uq.css';
import '../../css/h/hukavsluy.css';
import '../../css/f/fya93zokn.css';
import '../../css/p/p-z7_ub6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="l-yd41bok"/><path class="whx9d-dzy"/><path class="qgyl-l-uq"/><path class="hukavsluy"/><path class="fya93zokn"/><path class="p-z7_ub6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cake"} {...others} />);
}

export default Component;
