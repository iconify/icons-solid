import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlnzhpbwh.css';
import '../../css/m/m_nk2rb0o.css';
import '../../css/c/cr2jnd9mf.css';
import '../../css/y/yr0l6zbof.css';
import '../../css/s/sm3lebcwa.css';
import '../../css/v/v3gy0v0mm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vlnzhpbwh"/><path class="m_nk2rb0o"/><path class="cr2jnd9mf"/><path class="yr0l6zbof"/><path class="sm3lebcwa"/><path class="v3gy0v0mm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:list-add"} {...others} />);
}

export default Component;
