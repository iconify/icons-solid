import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h5hdeyban.css';
import '../../css/j/jqnx05w0v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h5hdeyban"/><path class="jqnx05w0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:record-circle"} {...others} />);
}

export default Component;
