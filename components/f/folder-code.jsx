import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/q/qdeokdb_z.css';
import '../../css/b/bmhca-ble.css';
import '../../css/u/ufnjyxb9x.css';
import '../../css/m/mysd7-bzz.css';
import '../../css/z/zhxyjhb8k.css';
import '../../css/n/n28vlsl5a.css';
import '../../css/i/iqhjyybzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="qdeokdb_z wm-shadow"/><path class="bmhca-ble"/><path class="ufnjyxb9x"/><path class="mysd7-bzz"/><path class="wm-shine zhxyjhb8k"/><path class="n28vlsl5a wm-deco"/><path class="iqhjyybzt wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:folder-code"} {...others} />);
}

export default Component;
