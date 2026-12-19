import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpuvw3cfe.css';
import '../../css/a/a8835xb0o.css';
import '../../css/j/j6mo9kb6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qpuvw3cfe"/><path class="a8835xb0o"/><path class="j6mo9kb6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-minus-broken"} {...others} />);
}

export default Component;
