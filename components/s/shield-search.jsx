import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fnn2ncb7l.css';
import '../../css/g/gfe6ediqe.css';
import '../../css/w/wk0_gmb_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fnn2ncb7l"/><path class="gfe6ediqe"/><path class="wk0_gmb_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-search"} {...others} />);
}

export default Component;
