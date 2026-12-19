import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9qem08xd.css';
import '../../css/j/jda8w9bgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h9qem08xd"/><path class="jda8w9bgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-2"} {...others} />);
}

export default Component;
