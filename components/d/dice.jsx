import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/c/c912v3bis.css';
import '../../css/z/zsg4102to.css';
import '../../css/a/a2bssgbwd.css';
import '../../css/g/g5oxnp7an.css';
import '../../css/t/t14s8qjhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="c912v3bis"/><path class="zsg4102to"/><path class="a2bssgbwd"/><path class="g5oxnp7an"/><path class="t14s8qjhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dice"} {...others} />);
}

export default Component;
