import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/ecl9mibod.css';
import '../../css/d/d1sqlf79m.css';
import '../../css/i/i93ra073t.css';
import '../../css/p/psepcqbca.css';
import '../../css/f/f6nkrbblw.css';
import '../../css/c/cpfn9_b1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ecl9mibod wm-shadow"/><path class="d1sqlf79m"/><path class="i93ra073t"/><path class="psepcqbca"/><path class="f6nkrbblw"/><path class="cpfn9_b1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:shield-ban"} {...others} />);
}

export default Component;
