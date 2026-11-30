import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaiezibnj.css';
import '../../css/i/igx4x0blx.css';
import '../../css/i/iupl6tzhw.css';
import '../../css/h/hihch7ngz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oaiezibnj"/><path class="igx4x0blx"/><path class="iupl6tzhw"/><path class="hihch7ngz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-output-duotone"} {...others} />);
}

export default Component;
