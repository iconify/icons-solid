import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a_2m23b3j.css';
import '../../css/r/rlyqeqb5c.css';
import '../../css/w/wtl4ombtk.css';
import '../../css/p/p5nbenooe.css';
import '../../css/z/z-30h4ban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a_2m23b3j"/><path class="rlyqeqb5c"/><path class="wtl4ombtk"/><path class="p5nbenooe"/><path class="z-30h4ban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clock-arrow-up-duotone"} {...others} />);
}

export default Component;
