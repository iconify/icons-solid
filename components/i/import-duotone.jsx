import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tvbjsxrsv.css';
import '../../css/c/c9d511bhy.css';
import '../../css/i/ivo66eb1p.css';
import '../../css/n/n268ihbam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tvbjsxrsv"/><path class="c9d511bhy"/><path class="ivo66eb1p"/><path class="n268ihbam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:import-duotone"} {...others} />);
}

export default Component;
