import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xvp0-sbkg.css';
import '../../css/g/ghlryvb3p.css';
import '../../css/d/duzqd2l4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xvp0-sbkg"/><path class="ghlryvb3p"/><path class="duzqd2l4s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:copy-filled"} {...others} />);
}

export default Component;
