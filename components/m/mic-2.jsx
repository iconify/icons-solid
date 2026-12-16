import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/o16y14e_h.css';
import '../../css/k/k7zh_va4l.css';
import '../../css/p/pg5vvk0_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="o16y14e_h"/><path class="k7zh_va4l"/><path class="pg5vvk0_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:mic-2"} {...others} />);
}

export default Component;
