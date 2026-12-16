import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/m/mze0tybgz.css';
import '../../css/w/w4-jvuafn.css';
import '../../css/y/ylhc2k9_j.css';
import '../../css/k/kkujixbrt.css';
import '../../css/m/mkonn8msi.css';
import '../../css/t/tv5yr4beu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="mze0tybgz wm-shadow"/><path class="w4-jvuafn"/><path class="ylhc2k9_j"/><path class="kkujixbrt"/><path class="mkonn8msi wm-shine"/><path class="tv5yr4beu wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:chart-radar"} {...others} />);
}

export default Component;
