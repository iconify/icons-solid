import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn9d1jbtx.css';
import '../../css/w/whdz10bmu.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/d_ke-dnmg.css';
import '../../css/u/udwpsccib.css';
import '../../css/o/odlh506ks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pn9d1jbtx"/><path class="whdz10bmu"/><g class="n52mgrb1s"><path class="d_ke-dnmg"/><path class="udwpsccib"/><path class="odlh506ks"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-twotone"} {...others} />);
}

export default Component;
