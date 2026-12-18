import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wo2aidtjj.css';
import '../../css/c/ctpk8ac1o.css';
import '../../css/g/gg6rpzbil.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wo2aidtjj"/><path class="ctpk8ac1o"/><path class="gg6rpzbil"/><path class="gj5j6cbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:search-status-2"} {...others} />);
}

export default Component;
