import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrsa5_dkl.css';
import '../../css/w/wmabv7bth.css';
import '../../css/l/l7wbsh33c.css';
import '../../css/v/vmt5vvbhk.css';
import '../../css/x/xfyl6-ckx.css';
import '../../css/s/sfnp5ibiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vrsa5_dkl"/><path class="wmabv7bth"/><circle class="l7wbsh33c"/><circle class="vmt5vvbhk"/><circle class="xfyl6-ckx"/><circle class="sfnp5ibiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pig"} {...others} />);
}

export default Component;
