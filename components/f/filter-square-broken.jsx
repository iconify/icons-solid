import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q81ei661r.css';
import '../../css/p/pug7i9but.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q81ei661r"/><path class="pug7i9but"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-square-broken"} {...others} />);
}

export default Component;
