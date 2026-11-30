import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/h/hhl6m7h4m.css';
import '../../css/x/xzwnk0dnv.css';
import '../../css/e/e68h271iz.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="z1_2f3d9v"/><path class="hhl6m7h4m"/><path class="xzwnk0dnv"/><path class="e68h271iz"/><path class="ogac021hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-pull-request-create-duotone"} {...others} />);
}

export default Component;
