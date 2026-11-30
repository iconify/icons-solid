import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m3up6l0wb.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ae-va4dmi.css';
import '../../css/i/i-cz4acav.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m3up6l0wb secondary"/><g class="dt0cm9dhy primary"><path class="ae-va4dmi"/><path class="i-cz4acav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:line-start-triangle-duo"} {...others} />);
}

export default Component;
