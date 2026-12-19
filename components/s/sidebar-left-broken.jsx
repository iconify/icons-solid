import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-gmnvbvz.css';
import '../../css/p/pq9ugkbqu.css';
import '../../css/s/swhxccbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c-gmnvbvz"/><path class="pq9ugkbqu"/><path class="swhxccbhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-left-broken"} {...others} />);
}

export default Component;
