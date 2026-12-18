import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/odc7cobwc.css';
import '../../css/j/jkd__o1fl.css';
import '../../css/o/oh-a85bpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="odc7cobwc"/><path class="jkd__o1fl"/><path class="oh-a85bpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:voicemail"} {...others} />);
}

export default Component;
