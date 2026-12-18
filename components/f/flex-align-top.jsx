import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e1ccb92oq.css';
import '../../css/f/f581s6b8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e1ccb92oq"/><path class="f581s6b8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flex-align-top"} {...others} />);
}

export default Component;
