import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bgow4tyhy.css';
import '../../css/j/j1l0_pbid.css';
import '../../css/j/jrmcfu9hb.css';
import '../../css/r/rriqf1b1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bgow4tyhy"/><path class="j1l0_pbid"/><path class="jrmcfu9hb"/><path class="rriqf1b1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:layout"} {...others} />);
}

export default Component;
