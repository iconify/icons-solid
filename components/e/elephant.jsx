import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/a/a2ka09b7d.css';
import '../../css/t/t92e0gb6a.css';
import '../../css/j/j2zhh_trq.css';
import '../../css/d/ddjhlzb5y.css';
import '../../css/k/karesobny.css';
import '../../css/t/tv5yr4beu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="a2ka09b7d wm-shadow"/><path class="t92e0gb6a"/><path class="j2zhh_trq"/><path class="ddjhlzb5y"/><path class="karesobny wm-shine"/><path class="tv5yr4beu wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:elephant"} {...others} />);
}

export default Component;
