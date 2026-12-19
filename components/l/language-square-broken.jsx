import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsznuqthu.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/j/j213wmqid.css';
import '../../css/t/twn52sbyv.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nsznuqthu"/><path class="iej2f4b_j"/><path class="j213wmqid"/><path class="twn52sbyv"/><path class="m5izxujgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:language-square-broken"} {...others} />);
}

export default Component;
