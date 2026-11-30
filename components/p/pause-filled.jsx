import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bq661hb2l.css';
import '../../css/i/izpz64b6w.css';
import '../../css/l/l6b_ssblp.css';
import '../../css/j/j7ic502mq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bq661hb2l"/><path class="izpz64b6w"/><path class="l6b_ssblp"/><path class="j7ic502mq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pause-filled"} {...others} />);
}

export default Component;
