import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/tfzd_wb7f.css';
import '../../css/q/qamk5fw2h.css';
import '../../css/r/r1hhwpbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="tfzd_wb7f"/><path class="qamk5fw2h"/><path class="r1hhwpbya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:folder-heart"} {...others} />);
}

export default Component;
