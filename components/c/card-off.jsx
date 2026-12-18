import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fuq08ccpj.css';
import '../../css/u/uyl6-zbeh.css';
import '../../css/s/szcuiob1d.css';
import '../../css/b/bg62b6k5y.css';
import '../../css/k/kucb1bbme.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fuq08ccpj"/><path class="uyl6-zbeh"/><path class="szcuiob1d"/><path class="bg62b6k5y"/><path class="kucb1bbme"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-off"} {...others} />);
}

export default Component;
