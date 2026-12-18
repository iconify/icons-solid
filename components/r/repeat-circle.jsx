import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/j/jdmphc0zh.css';
import '../../css/f/fmdo_7bug.css';
import '../../css/a/av0yuljuf.css';
import '../../css/p/pbzrf8b5w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="jdmphc0zh"/><path class="fmdo_7bug"/><path class="av0yuljuf"/><path class="pbzrf8b5w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:repeat-circle"} {...others} />);
}

export default Component;
