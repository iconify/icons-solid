import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn9d1jbtx.css';
import '../../css/t/tc5oybbln.css';
import '../../css/d/d_ke-dnmg.css';
import '../../css/u/udwpsccib.css';
import '../../css/o/odlh506ks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pn9d1jbtx"/><path class="tc5oybbln"/><path class="d_ke-dnmg"/><path class="udwpsccib"/><path class="odlh506ks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-broken"} {...others} />);
}

export default Component;
