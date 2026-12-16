import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a9chfzbgq.css';
import '../../css/v/vt88urk9c.css';
import '../../css/c/c6vn6sbll.css';
import '../../css/x/xjjkay59b.css';
import '../../css/j/jxbnhnb6d.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a9chfzbgq"/><path class="vt88urk9c wm-shine"/><path class="c6vn6sbll wm-k"/><path class="wm-a xjjkay59b"/><path class="jxbnhnb6d wm-s"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bell-off"} {...others} />);
}

export default Component;
