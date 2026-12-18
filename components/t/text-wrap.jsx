import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3fum3bfs.css';
import '../../css/z/z1ybk3w5h.css';
import '../../css/g/gi7preq4v.css';
import '../../css/n/n2wlip-7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k3fum3bfs"/><path class="z1ybk3w5h"/><path class="gi7preq4v"/><path class="n2wlip-7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-wrap"} {...others} />);
}

export default Component;
