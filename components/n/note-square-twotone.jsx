import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hbbw82bjq.css';
import '../../css/f/f9_qn3bxv.css';
import '../../css/p/pxgsmzblz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pglv0okqw"/><g class="n52mgrb1s"><path class="hbbw82bjq"/><path class="f9_qn3bxv"/><path class="pxgsmzblz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-square-twotone"} {...others} />);
}

export default Component;
