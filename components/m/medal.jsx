import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j34q7m_hp.css';
import '../../css/i/iaom5ebml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j34q7m_hp"/><path class="iaom5ebml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:medal"} {...others} />);
}

export default Component;
