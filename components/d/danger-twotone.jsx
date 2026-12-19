import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0e00-b2f.css';
import '../../css/d/d6jc_y31t.css';
import '../../css/c/ce5b6prym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o0e00-b2f"/><path class="d6jc_y31t"/><path class="ce5b6prym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:danger-twotone"} {...others} />);
}

export default Component;
