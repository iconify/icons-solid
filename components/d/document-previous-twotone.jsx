import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/ogvlbkbxu.css';
import '../../css/z/z-jkz1bgd.css';
import '../../css/v/vrqe1fbxi.css';
import '../../css/a/a1lddobxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ogvlbkbxu"/><path class="z-jkz1bgd"/></g><path class="vrqe1fbxi"/><path class="a1lddobxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-previous-twotone"} {...others} />);
}

export default Component;
