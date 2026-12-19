import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/i/i-r5gil-u.css';
import '../../css/s/sxjfj9pym.css';
import '../../css/y/ytc_zqb4s.css';
import '../../css/e/el9r7obsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yw2wdncae"/><path class="i-r5gil-u"/><path class="sxjfj9pym"/><path class="ytc_zqb4s"/><path class="el9r7obsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:alarm-twotone"} {...others} />);
}

export default Component;
