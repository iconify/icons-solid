import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtmxvpxrn.css';
import '../../css/l/l6nxqsb8e.css';
import '../../css/i/icwrx9c4g.css';
import '../../css/p/popslcc7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jtmxvpxrn"/><rect class="l6nxqsb8e"/><rect class="icwrx9c4g"/><path class="popslcc7d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:leaderboard"} {...others} />);
}

export default Component;
