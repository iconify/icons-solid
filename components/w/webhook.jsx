import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hdl2klvgu.css';
import '../../css/b/b7t31mw5h.css';
import '../../css/s/sk7q39yjh.css';
import '../../css/b/b2qohnadj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hdl2klvgu"/><path class="b7t31mw5h wm-k"/><path class="sk7q39yjh wm-a"/><path class="b2qohnadj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:webhook"} {...others} />);
}

export default Component;
