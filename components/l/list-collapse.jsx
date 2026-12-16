import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/welj9p9oe.css';
import '../../css/z/z4os3xbux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="welj9p9oe"/><path class="z4os3xbux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:list-collapse"} {...others} />);
}

export default Component;
