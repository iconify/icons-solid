import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/piu9icbqz.css';
import '../../css/d/da77zbbjf.css';
import '../../css/d/d6dk5tv4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="piu9icbqz"/><path class="da77zbbjf"/><path class="d6dk5tv4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloudy-filled"} {...others} />);
}

export default Component;
