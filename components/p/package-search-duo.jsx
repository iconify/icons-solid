import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b0bybdnji.css';
import '../../css/a/a8h6k6eyz.css';
import '../../css/h/hnx-um_7s.css';
import '../../css/z/z1nyakr2i.css';
import '../../css/v/v-dzpkwlt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b0bybdnji"/><path class="a8h6k6eyz wm-s"/><path class="hnx-um_7s"/><path class="z1nyakr2i"/><path class="v-dzpkwlt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:package-search-duo"} {...others} />);
}

export default Component;
