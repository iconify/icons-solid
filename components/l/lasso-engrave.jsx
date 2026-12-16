import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oy5kuqbeg.css';
import '../../css/v/vw7zt4_3y.css';
import '../../css/r/rirh95sri.css';
import '../../css/g/gfub-sbsw.css';
import '../../css/g/gfhhpg7cn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="oy5kuqbeg wm-k"/><path class="vw7zt4_3y wm-shadow"/><path class="rirh95sri wm-k"/><path class="gfub-sbsw wm-k"/><path class="gfhhpg7cn wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lasso-engrave"} {...others} />);
}

export default Component;
