import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v0g2bb87v.css';
import '../../css/b/b20hsqbmn.css';
import '../../css/o/oajxu3bxp.css';
import '../../css/j/jqqaabbnp.css';
import '../../css/n/ngi12obiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v0g2bb87v"/><path class="b20hsqbmn"/><path class="oajxu3bxp"/><path class="jqqaabbnp"/><path class="ngi12obiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:voicemail-filled"} {...others} />);
}

export default Component;
