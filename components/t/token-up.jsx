import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uftmc5bup.css';
import '../../css/t/trdvn0bri.css';
import '../../css/h/hxm3anwiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uftmc5bup"/><path class="trdvn0bri"/><path class="hxm3anwiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:token-up"} {...others} />);
}

export default Component;
