import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwz-49kwt.css';
import '../../css/y/yszh21hre.css';
import '../../css/l/li9vc4b0i.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dwz-49kwt"/><path class="yszh21hre"/><path class="li9vc4b0i"/><path class="q6yonubkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-remove"} {...others} />);
}

export default Component;
