import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b3fv-6uco.css';
import '../../css/x/xpw-f7bao.css';
import '../../css/y/yz8id7znw.css';
import '../../css/x/xv2ubnbql.css';
import '../../css/g/gnddulbum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b3fv-6uco"/><path class="wm-s xpw-f7bao"/><path class="wm-s yz8id7znw"/><path class="xv2ubnbql"/><path class="gnddulbum wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cloud-lock-duo"} {...others} />);
}

export default Component;
