import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/q3858x_jz.css';
import '../../css/j/jmwp9sq8i.css';
import '../../css/b/bgy40actr.css';
import '../../css/q/qotjdbeyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="q3858x_jz"/><path class="jmwp9sq8i"/><path class="bgy40actr"/><path class="qotjdbeyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:inspection-panel-duotone"} {...others} />);
}

export default Component;
