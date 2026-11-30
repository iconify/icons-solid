import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h3a-npuav.css';
import '../../css/f/fkf_gcbra.css';
import '../../css/i/ids3fnbis.css';
import '../../css/j/jl29_kbzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h3a-npuav"/><path class="fkf_gcbra"/><path class="ids3fnbis"/><path class="h3a-npuav"/><path class="jl29_kbzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:groceries-duotone"} {...others} />);
}

export default Component;
