import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/ph9_0abqt.css';
import '../../css/o/o0nsrbcea.css';
import '../../css/p/pwdyapbac.css';
import '../../css/q/qmncala0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ph9_0abqt"/><path class="o0nsrbcea"/><path class="pwdyapbac"/><path class="qmncala0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:corner-right-down-duotone"} {...others} />);
}

export default Component;
