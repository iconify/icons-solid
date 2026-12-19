import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/midlw1bxm.css';
import '../../css/h/haeajcjpi.css';
import '../../css/e/ettzxw6bj.css';
import '../../css/n/noyz8j3kg.css';
import '../../css/d/dk5u6wblk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="midlw1bxm"/><path class="haeajcjpi"/><path class="ettzxw6bj"/><path class="noyz8j3kg"/><path class="dk5u6wblk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-cloud-broken"} {...others} />);
}

export default Component;
