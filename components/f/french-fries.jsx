import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z7xgwbh3d.css';
import '../../css/j/jd06scc-p.css';
import '../../css/l/luf-qdbdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="z7xgwbh3d"/><path class="jd06scc-p"/><path class="luf-qdbdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:french-fries"} {...others} />);
}

export default Component;
