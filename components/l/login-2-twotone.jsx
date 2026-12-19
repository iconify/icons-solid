import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp7nbsbue.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/f38mjgjfs.css';
import '../../css/r/rypt6pb6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gp7nbsbue"/><g class="n52mgrb1s"><path class="f38mjgjfs"/><path class="rypt6pb6q"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login-2-twotone"} {...others} />);
}

export default Component;
