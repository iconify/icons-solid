import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/p/p9wh8qbzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="p9wh8qbzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-9-broken"} {...others} />);
}

export default Component;
