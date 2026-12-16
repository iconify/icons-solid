import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cgehh7n9i.css';
import '../../css/g/g90qdmb3t.css';
import '../../css/y/y7q9racgb.css';
import '../../css/a/ant4uggmr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="cgehh7n9i wm-k"/><path class="g90qdmb3t wm-a"/><path class="y7q9racgb"/><path class="ant4uggmr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:pear"} {...others} />);
}

export default Component;
