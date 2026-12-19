import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aev07uumj.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/n/n1c301hqp.css';
import '../../css/t/twn52sbyv.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aev07uumj"/><path class="iej2f4b_j"/><path class="n1c301hqp"/><path class="twn52sbyv"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:language-circle-broken"} {...others} />);
}

export default Component;
