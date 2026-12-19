import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mb8hk2b-c.css';
import '../../css/b/biv86gb5b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mb8hk2b-c"/><path class="biv86gb5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:redo"} {...others} />);
}

export default Component;
