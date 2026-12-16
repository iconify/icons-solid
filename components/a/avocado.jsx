import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/n/n39yg9b2z.css';
import '../../css/g/gxevjhxzx.css';
import '../../css/b/balkl6ppr.css';
import '../../css/j/jm1mqxbgm.css';
import '../../css/e/elgg20bge.css';
import '../../css/a/anc8o49yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="n39yg9b2z wm-shadow"/><path class="gxevjhxzx"/><path class="balkl6ppr"/><path class="jm1mqxbgm"/><path class="elgg20bge wm-shine"/><path class="anc8o49yc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:avocado"} {...others} />);
}

export default Component;
