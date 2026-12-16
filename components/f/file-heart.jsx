import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/haq24bcug.css';
import '../../css/o/o-i-e2vso.css';
import '../../css/r/rwnewg9iu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="haq24bcug"/><path class="o-i-e2vso"/><path class="rwnewg9iu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:file-heart"} {...others} />);
}

export default Component;
