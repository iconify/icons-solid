import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uxh0he7ui.css';
import '../../css/f/fjkguwbim.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uxh0he7ui"/><path class="fjkguwbim"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-bubble-add"} {...others} />);
}

export default Component;
