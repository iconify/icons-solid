import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k339dzb1q.css';
import '../../css/i/iapw0jb5p.css';
import '../../css/m/mqli1vsiw.css';
import '../../css/o/owygvpbcl.css';
import '../../css/l/le70xybxq.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k339dzb1q"/><path class="iapw0jb5p"/><path class="mqli1vsiw"/><path class="owygvpbcl"/><path class="le70xybxq"/><path class="w86mmpmor"/><path class="iapw0jb5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-closed-package-duotone"} {...others} />);
}

export default Component;
