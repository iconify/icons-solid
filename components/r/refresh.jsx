import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nuincccey.css';
import '../../css/q/qhzwx-a_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nuincccey"/><path class="qhzwx-a_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:refresh"} {...others} />);
}

export default Component;
