import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cfo38mbtx.css';
import '../../css/y/yszh21hre.css';
import '../../css/l/li9vc4b0i.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cfo38mbtx"/><path class="yszh21hre"/><path class="li9vc4b0i"/><path class="q6yonubkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-remove-broken"} {...others} />);
}

export default Component;
