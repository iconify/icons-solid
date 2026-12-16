import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jtkq8jb8r.css';
import '../../css/s/sucshhmed.css';
import '../../css/j/ji_0dzblv.css';
import '../../css/e/ea_atmfyb.css';
import '../../css/i/iqqcnsxtq.css';
import '../../css/y/yuobg4bux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jtkq8jb8r"/><path class="sucshhmed wm-shine"/><path class="ji_0dzblv wm-k"/><path class="ea_atmfyb wm-a"/><path class="iqqcnsxtq wm-s"/><path class="wm-deco yuobg4bux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sunrise"} {...others} />);
}

export default Component;
