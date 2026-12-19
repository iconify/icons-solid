import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k2h2gzjnd.css';
import '../../css/b/bedqqkban.css';
import '../../css/a/awxh355-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="k2h2gzjnd"/><path class="bedqqkban"/><path class="awxh355-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:javascript"} {...others} />);
}

export default Component;
