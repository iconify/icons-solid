import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bepcpjbpd.css';
import '../../css/a/a-p2g-tba.css';
import '../../css/v/vuqiugxrs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bepcpjbpd"/><path class="a-p2g-tba"/><path class="vuqiugxrs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-2-broken"} {...others} />);
}

export default Component;
