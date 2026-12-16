import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cbk-rd2aq.css';
import '../../css/b/b8yfve2cr.css';
import '../../css/x/xi4r5ei_t.css';
import '../../css/e/ev21jebkr.css';
import '../../css/n/nxxpsub0e.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cbk-rd2aq"/><path class="b8yfve2cr wm-shine"/><path class="wm-k xi4r5ei_t"/><path class="ev21jebkr wm-a"/><path class="nxxpsub0e wm-s"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:umbrella-off"} {...others} />);
}

export default Component;
