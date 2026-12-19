import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nq68so-dn.css';
import '../../css/v/vkv0z1b7x.css';
import '../../css/c/crp7wjqff.css';
import '../../css/d/dprfvbcqq.css';
import '../../css/y/ys9pn8ams.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nq68so-dn"/><path class="vkv0z1b7x"/><path class="crp7wjqff"/><path class="dprfvbcqq"/><path class="ys9pn8ams"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-filter-broken"} {...others} />);
}

export default Component;
