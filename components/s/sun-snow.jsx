import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/egvb6jb3y.css';
import '../../css/p/p3xnkgb9d.css';
import '../../css/d/d89vx_o7x.css';
import '../../css/j/jtpbm-b4e.css';
import '../../css/s/sbnzdzbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="egvb6jb3y"/><path class="p3xnkgb9d wm-shine"/><path class="d89vx_o7x wm-k"/><path class="jtpbm-b4e wm-a"/><path class="sbnzdzbbh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sun-snow"} {...others} />);
}

export default Component;
