import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/chrxt0_6x.css';
import '../../css/a/ar9xdqvbz.css';
import '../../css/a/ah6i1ebya.css';
import '../../css/t/tzgjucbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="chrxt0_6x"/><path class="ar9xdqvbz"/><path class="ah6i1ebya"/><path class="tzgjucbbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-aquarius-duotone"} {...others} />);
}

export default Component;
