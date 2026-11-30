import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rbkcz3bez.css';
import '../../css/x/x3s1nbyaq.css';
import '../../css/c/cu2sb0bsy.css';
import '../../css/m/m3iym5-2n.css';
import '../../css/j/ja-d7-b4a.css';
import '../../css/y/yykei3bja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rbkcz3bez"/><path class="x3s1nbyaq"/><path class="cu2sb0bsy"/><path class="m3iym5-2n"/><path class="ja-d7-b4a"/><path class="yykei3bja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rainbow-duotone"} {...others} />);
}

export default Component;
