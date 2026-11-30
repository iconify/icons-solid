import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/szn6mre7s.css';
import '../../css/h/h2omtfdxo.css';
import '../../css/o/ohgd3gv4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="szn6mre7s"/><path class="szn6mre7s"/><path class="h2omtfdxo"/><path class="ohgd3gv4d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fridge-duotone"} {...others} />);
}

export default Component;
