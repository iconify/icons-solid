import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8835xb0o.css';
import '../../css/j/j6mo9kb6d.css';
import '../../css/w/wix--abns.css';
import '../../css/q/qpuvw3cfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a8835xb0o"/><path class="j6mo9kb6d"/><path class="wix--abns"/><path class="qpuvw3cfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-add-broken"} {...others} />);
}

export default Component;
