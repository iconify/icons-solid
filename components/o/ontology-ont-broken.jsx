import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/heabnjb3p.css';
import '../../css/n/n8a-tzbkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="heabnjb3p"/><path class="n8a-tzbkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ontology-ont-broken"} {...others} />);
}

export default Component;
