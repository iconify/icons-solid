import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_wyhm3-q.css';
import '../../css/x/x2b06jccs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m_wyhm3-q"/><path class="x2b06jccs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sun-broken"} {...others} />);
}

export default Component;
