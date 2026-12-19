import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/j4126n87t.css';
import '../../css/l/l7kq8d5sx.css';
import '../../css/p/pc67zmigb.css';
import '../../css/w/w0gm11_fk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="j4126n87t"/><path class="l7kq8d5sx"/><path class="pc67zmigb"/><path class="w0gm11_fk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:siacoin-sc-broken"} {...others} />);
}

export default Component;
