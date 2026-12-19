import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b102kr28r.css';
import '../../css/o/o2vqd9jqx.css';
import '../../css/m/mp7wzum8k.css';
import '../../css/q/q3k7bdbsw.css';
import '../../css/p/pnfcfrbkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b102kr28r"/><path class="o2vqd9jqx"/><path class="mp7wzum8k"/><path class="q3k7bdbsw"/><path class="pnfcfrbkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-broken"} {...others} />);
}

export default Component;
