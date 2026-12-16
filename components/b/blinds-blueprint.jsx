import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/d/dybhdvbfu.css';
import '../../css/p/p40a-pb-m.css';
import '../../css/q/qmauy_88m.css';
import '../../css/o/o2m5tdbro.css';
import '../../css/x/xilwy3blw.css';
import '../../css/i/iif_gzb5c.css';
import '../../css/v/vz7a_8bxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="dybhdvbfu wm-deco"/><path class="p40a-pb-m wm-deco"/><path class="qmauy_88m wm-deco"/><path class="o2m5tdbro wm-k"/><path class="wm-a xilwy3blw"/><path class="iif_gzb5c wm-k"/><path class="vz7a_8bxw wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:blinds-blueprint"} {...others} />);
}

export default Component;
