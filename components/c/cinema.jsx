import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yojvswoyv.css';
import '../../css/a/akrosxbtk.css';
import '../../css/z/za9xjfbjl.css';
import '../../css/v/vffu-dm_q.css';
import '../../css/f/fw4u-t_dg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yojvswoyv"/><path class="akrosxbtk"/><rect class="za9xjfbjl"/><rect class="vffu-dm_q"/><rect class="fw4u-t_dg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cinema"} {...others} />);
}

export default Component;
