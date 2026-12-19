import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wc6_v9b8s.css';
import '../../css/r/ruys6lbdo.css';
import '../../css/g/go9e6zbyc.css';
import '../../css/l/l500k9rea.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wc6_v9b8s"/><path class="ruys6lbdo"/><path class="go9e6zbyc"/><path class="l500k9rea"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-slash-broken"} {...others} />);
}

export default Component;
