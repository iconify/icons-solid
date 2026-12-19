import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o1dc7yp8t.css';
import '../../css/p/po0dg6shw.css';
import '../../css/c/c3mtu97zy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="o1dc7yp8t"/><path class="po0dg6shw"/><path class="c3mtu97zy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nexo-nexo-broken"} {...others} />);
}

export default Component;
