import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a6hi74w5p.css';
import '../../css/b/b3-i21bbl.css';
import '../../css/d/d1yvj5bjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a6hi74w5p"/><path class="b3-i21bbl"/><path class="d1yvj5bjp"/><path class="a6hi74w5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-turkish-lira-duotone"} {...others} />);
}

export default Component;
