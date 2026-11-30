import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h0j3z-_az.css';
import '../../css/x/xovwe1bpy.css';
import '../../css/a/anxbu6pzj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h0j3z-_az"/><path class="xovwe1bpy"/><path class="anxbu6pzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:music-player"} {...others} />);
}

export default Component;
