import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cj4w7vp6a.css';
import '../../css/o/obojnqbxf.css';
import '../../css/j/j7ev9func.css';
import '../../css/y/y9mv460wt.css';
import '../../css/p/pft5enzrx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><circle class="cj4w7vp6a wm-k"/><circle class="obojnqbxf wm-k"/><circle class="j7ev9func wm-a"/><path class="wm-a y9mv460wt"/><path class="pft5enzrx wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avatar-person-wheelchair-duo"} {...others} />);
}

export default Component;
