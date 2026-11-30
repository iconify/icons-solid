import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qbh68gp8h.css';
import '../../css/c/cor5thp5x.css';
import '../../css/q/q2srb6b1h.css';
import '../../css/e/e68h271iz.css';
import '../../css/o/ogac021hk.css';
import '../../css/i/is9e_0bzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qbh68gp8h"/><path class="cor5thp5x"/><path class="q2srb6b1h"/><path class="e68h271iz"/><path class="ogac021hk"/><path class="is9e_0bzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-plus-duotone"} {...others} />);
}

export default Component;
