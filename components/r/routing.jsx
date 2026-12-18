import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/polf18b8w.css';
import '../../css/q/q1xg6ubmh.css';
import '../../css/a/awmgyrtdl.css';
import '../../css/y/yq1z683dn.css';
import '../../css/l/lvrx9lrpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="polf18b8w"/><path class="q1xg6ubmh"/><path class="awmgyrtdl"/><path class="yq1z683dn"/><path class="lvrx9lrpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:routing"} {...others} />);
}

export default Component;
