import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kq347ybuj.css';
import '../../css/z/zt9g8_20e.css';
import '../../css/q/qrsook80m.css';
import '../../css/s/sce53n25j.css';
import '../../css/r/rit_uybnd.css';
import '../../css/w/whvu91bsd.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kq347ybuj"/><path class="zt9g8_20e"/><path class="qrsook80m wm-shine"/><path class="sce53n25j wm-k"/><path class="rit_uybnd wm-a"/><path class="whvu91bsd wm-s"/><path class="jgtis7b9v wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lion-head"} {...others} />);
}

export default Component;
