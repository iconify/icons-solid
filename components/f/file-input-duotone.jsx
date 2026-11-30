import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g4ylxhs_s.css';
import '../../css/u/u-97tobaz.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/i/irucmk9ur.css';
import '../../css/q/qdv8dcckf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g4ylxhs_s"/><path class="u-97tobaz"/><path class="boz1ay-3b"/><path class="irucmk9ur"/><path class="qdv8dcckf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-input-duotone"} {...others} />);
}

export default Component;
