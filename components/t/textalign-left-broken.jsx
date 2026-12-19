import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccwq2bv8i.css';
import '../../css/p/pu91j7b9t.css';
import '../../css/x/xd2okf5_r.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/u/un9xd1qen.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ccwq2bv8i"/><path class="pu91j7b9t"/><path class="xd2okf5_r"/><path class="fedpg_vtg"/><path class="un9xd1qen"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-left-broken"} {...others} />);
}

export default Component;
