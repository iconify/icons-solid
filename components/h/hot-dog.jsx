import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/n/n36dp4bat.css';
import '../../css/h/hrfjs4d1v.css';
import '../../css/m/mjvus7nub.css';
import '../../css/e/e0oiyva-h.css';
import '../../css/r/rwyxbgbkj.css';
import '../../css/v/va24cfbwm.css';
import '../../css/z/zy5wd1-0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="n36dp4bat wm-shadow"/><path class="hrfjs4d1v"/><path class="mjvus7nub"/><path class="e0oiyva-h"/><path class="rwyxbgbkj"/><path class="va24cfbwm wm-shine"/><path class="wm-deco zy5wd1-0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:hot-dog"} {...others} />);
}

export default Component;
