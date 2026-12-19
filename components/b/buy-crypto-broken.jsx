import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsx3jqgti.css';
import '../../css/j/jt7lqbbkn.css';
import '../../css/p/p89x2gbfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zsx3jqgti"/><path class="jt7lqbbkn"/><path class="p89x2gbfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buy-crypto-broken"} {...others} />);
}

export default Component;
