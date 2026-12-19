import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nio-0lx6n.css';
import '../../css/z/z8dqjgb2n.css';
import '../../css/w/w8dpg5b3s.css';
import '../../css/p/p4ay8vs3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nio-0lx6n"/><path class="z8dqjgb2n"/><path class="w8dpg5b3s"/><path class="p4ay8vs3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-slash-bold"} {...others} />);
}

export default Component;
