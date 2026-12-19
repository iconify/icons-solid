import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ernyesb_l.css';
import '../../css/z/zzdnpccjb.css';
import '../../css/n/nrvmps7pg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ernyesb_l"/><path class="zzdnpccjb"/><path class="nrvmps7pg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-favorite-broken"} {...others} />);
}

export default Component;
