import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/e/e9tc_n5de.css';
import '../../css/j/j4p2wsb9m.css';
import '../../css/m/mdoy-ok0h.css';
import '../../css/m/myu9vzbbz.css';
import '../../css/q/qkx1dtbse.css';
import '../../css/j/jwg8dcbui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="e9tc_n5de"/><path class="j4p2wsb9m"/><path class="mdoy-ok0h"/></g><path class="myu9vzbbz"/><path class="qkx1dtbse"/><path class="jwg8dcbui"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-up-contrast"} {...others} />);
}

export default Component;
