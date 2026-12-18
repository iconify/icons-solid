import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ua7j_0m_d.css';
import '../../css/t/tvv5eposa.css';
import '../../css/p/pkgn52b4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ua7j_0m_d"/><path class="tvv5eposa"/><path class="pkgn52b4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:export-square"} {...others} />);
}

export default Component;
