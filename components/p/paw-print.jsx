import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/b-myucbfi.css';
import '../../css/r/r1rf8o_8w.css';
import '../../css/f/fvatr3rxf.css';
import '../../css/k/kviqtt7ko.css';
import '../../css/f/fz-4arbvd.css';
import '../../css/a/a92wdcbcy.css';
import '../../css/y/y-vmvcn3x.css';
import '../../css/w/wm_ouubjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="b-myucbfi"/><path class="r1rf8o_8w"/><path class="fvatr3rxf wm-shine"/><path class="kviqtt7ko wm-k"/><path class="fz-4arbvd wm-a"/><path class="a92wdcbcy"/><path class="y-vmvcn3x"/><path class="wm-shine wm_ouubjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:paw-print"} {...others} />);
}

export default Component;
