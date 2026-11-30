import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/z-3d9bs2r.css';
import '../../css/i/iygbum8fl.css';
import '../../css/b/b8q0hxbzt.css';
import '../../css/g/grfmdgz4z.css';
import '../../css/z/zxklj6bww.css';
import '../../css/e/ef8hlib2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG0s6fcc6X" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="z-3d9bs2r"/></mask><g mask="url(#SVG0s6fcc6X)"><path class="iygbum8fl"/><path class="b8q0hxbzt"/><path class="grfmdgz4z"/><path class="zxklj6bww"/></g><path class="ef8hlib2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:guitar-electric-filled"} {...others} />);
}

export default Component;
