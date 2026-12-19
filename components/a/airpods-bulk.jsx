import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqc1yjbws.css';
import '../../css/x/xf5hjpb_s.css';
import '../../css/a/acj5hnbzh.css';
import '../../css/a/ac710qipk.css';
import '../../css/f/fpnspoq8v.css';
import '../../css/v/vecl42n1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gqc1yjbws"/><path class="xf5hjpb_s"/><path class="acj5hnbzh"/><path class="ac710qipk"/><path class="fpnspoq8v"/><path class="vecl42n1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpods-bulk"} {...others} />);
}

export default Component;
