import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k8o97acme.css';
import '../../css/s/s5220ct4r.css';
import '../../css/d/d-g10wbai.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="k8o97acme"/><path class="s5220ct4r"/><path class="d-g10wbai"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sl-4x3"} {...others} />);
}

export default Component;
