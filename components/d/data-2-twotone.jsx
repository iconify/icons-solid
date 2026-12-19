import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b0s3b55ni.css';
import '../../css/u/uc2_-_bep.css';
import '../../css/o/oaj56ib0v.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/t/thvxcel8t.css';
import '../../css/g/g8xtvfbee.css';
import '../../css/a/ac29-2byl.css';
import '../../css/b/bw3k20ogo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b0s3b55ni"/><path class="uc2_-_bep"/><path class="oaj56ib0v"/><g class="fj-6xh4wb"><path class="thvxcel8t"/><path class="g8xtvfbee"/><path class="ac29-2byl"/></g><path class="bw3k20ogo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:data-2-twotone"} {...others} />);
}

export default Component;
