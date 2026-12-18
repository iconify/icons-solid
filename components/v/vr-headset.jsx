import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w7keaqdxh.css';
import '../../css/j/j5zcm8n7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w7keaqdxh"/><path class="j5zcm8n7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:vr-headset"} {...others} />);
}

export default Component;
