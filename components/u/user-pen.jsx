import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v2-wjsb1q.css';
import '../../css/s/s3uqflb0g.css';
import '../../css/q/qqzcgzbjt.css';
import '../../css/g/g9571pbxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="v2-wjsb1q"/><path class="s3uqflb0g"/><path class="qqzcgzbjt"/><path class="g9571pbxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:user-pen"} {...others} />);
}

export default Component;
