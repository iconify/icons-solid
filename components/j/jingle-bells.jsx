import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pca356kem.css';
import '../../css/m/mpta5zg1v.css';
import '../../css/y/yzg88kcoq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pca356kem wm-k"/><path class="mpta5zg1v wm-a"/><path class="wm-s yzg88kcoq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:jingle-bells"} {...others} />);
}

export default Component;
