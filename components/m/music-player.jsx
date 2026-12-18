import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rit15jh4l.css';
import '../../css/t/t_9oy06sn.css';
import '../../css/v/v3g6xoxym.css';
import '../../css/q/qu_xg1bkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rit15jh4l"/><rect class="t_9oy06sn"/><circle class="v3g6xoxym"/><circle class="qu_xg1bkk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:music-player"} {...others} />);
}

export default Component;
