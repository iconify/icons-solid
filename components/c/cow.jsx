import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/imc1yq73v.css';
import '../../css/f/fy2vm8bar.css';
import '../../css/x/x7e4bwbrb.css';
import '../../css/v/v4vrv0bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="imc1yq73v wm-k"/><path class="fy2vm8bar wm-a"/><path class="x7e4bwbrb"/><path class="v4vrv0bxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cow"} {...others} />);
}

export default Component;
