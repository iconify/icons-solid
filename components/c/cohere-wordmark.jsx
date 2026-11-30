import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p4ydjqa8r.css';
import '../../css/t/t3l6nz6dc.css';
import '../../css/k/kk100x9nw.css';
import '../../css/b/bqcfmhn6a.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="p4ydjqa8r"/><path class="t3l6nz6dc"/><path class="kk100x9nw"/><path class="bqcfmhn6a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:cohere-wordmark"} {...others} />);
}

export default Component;
