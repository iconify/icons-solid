import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t__snrb1f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x8liuteib.css';
import '../../css/i/ia593r83i.css';
import '../../css/s/sa7tewg_k.css';
import '../../css/j/jnwmwjgoe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary t__snrb1f"/><g class="dt0cm9dhy primary"><path class="x8liuteib"/><path class="ia593r83i"/><path class="sa7tewg_k"/><path class="jnwmwjgoe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:windows-duo"} {...others} />);
}

export default Component;
