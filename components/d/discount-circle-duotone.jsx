import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/w/wqg4pfb1g.css';
import '../../css/a/ax34zlq4r.css';
import '../../css/b/biwl0zb5q.css';
import '../../css/b/b84i6sbup.css';
import '../../css/h/hxu84rnai.css';
import '../../css/e/e-nybvgso.css';
import '../../css/h/hsjiheb4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="wqg4pfb1g"/><path class="ax34zlq4r"/><path class="biwl0zb5q"/></g><path class="b84i6sbup"/><path class="hxu84rnai"/><path class="e-nybvgso"/><path class="hsjiheb4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discount-circle-duotone"} {...others} />);
}

export default Component;
