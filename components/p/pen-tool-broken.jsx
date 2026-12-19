import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gz16p2-7w.css';
import '../../css/w/w76xmpyae.css';
import '../../css/k/kk6at7neb.css';
import '../../css/f/f5gxbfb8j.css';
import '../../css/a/alixhccac.css';
import '../../css/m/mu17a3spy.css';
import '../../css/t/t0jf9qbbv.css';
import '../../css/b/bzqyuzgdh.css';
import '../../css/g/gz9-73rbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gz16p2-7w"/><path class="w76xmpyae"/><path class="kk6at7neb"/><path class="f5gxbfb8j"/><path class="alixhccac"/><path class="mu17a3spy"/><path class="t0jf9qbbv"/><path class="bzqyuzgdh"/><path class="gz9-73rbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-tool-broken"} {...others} />);
}

export default Component;
