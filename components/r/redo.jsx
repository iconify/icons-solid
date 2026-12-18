import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c4wfa-t3q.css';
import '../../css/c/cyowdm4ko.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c4wfa-t3q"/><path class="cyowdm4ko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:redo"} {...others} />);
}

export default Component;
