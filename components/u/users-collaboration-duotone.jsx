import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/g/g90szcbwu.css';
import '../../css/r/r7z88kbyq.css';
import '../../css/j/jizzvhbxt.css';
import '../../css/h/hmrl3ikzu.css';
import '../../css/w/ww544bb2j.css';
import '../../css/i/i1uew6b0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="g90szcbwu"/><path class="r7z88kbyq"/><path class="jizzvhbxt"/><path class="hmrl3ikzu"/><path class="ww544bb2j"/><path class="i1uew6b0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:users-collaboration-duotone"} {...others} />);
}

export default Component;
