import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/dnm3nvbqh.css';
import '../../css/g/g1y61b8ua.css';
import '../../css/e/edmcbnzng.css';
import '../../css/s/s7sp9oziu.css';
import '../../css/s/s51ui0b5o.css';
import '../../css/a/aexe23bqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="dnm3nvbqh wm-shadow"/><path class="g1y61b8ua"/><path class="edmcbnzng"/><path class="s7sp9oziu"/><path class="s51ui0b5o wm-shine"/><path class="aexe23bqk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:snowboard"} {...others} />);
}

export default Component;
