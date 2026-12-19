import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mvwdxhb3l.css';
import '../../css/w/w8ao49ban.css';
import '../../css/l/lfxqtqbga.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mvwdxhb3l"/><path class="w8ao49ban"/><path class="lfxqtqbga"/><path class="uvukslrpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dai-dai-broken"} {...others} />);
}

export default Component;
