import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k3hupybgq.css';
import '../../css/v/vn2v1qwvq.css';
import '../../css/c/ckxr2jugk.css';
import '../../css/c/cu8p8wp_r.css';
import '../../css/c/cztj6xb1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="k3hupybgq"/><path class="vn2v1qwvq"/><path class="ckxr2jugk"/><path class="cu8p8wp_r"/><path class="cztj6xb1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-remove"} {...others} />);
}

export default Component;
