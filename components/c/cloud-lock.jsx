import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xv2ubnbql.css';
import '../../css/g/gnddulbum.css';
import '../../css/y/yz8id7znw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xv2ubnbql"/><path class="gnddulbum wm-a"/><path class="wm-s yz8id7znw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cloud-lock"} {...others} />);
}

export default Component;
