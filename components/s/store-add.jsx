import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sg1_3rx6q.css';
import '../../css/b/bmoq_bc5i.css';
import '../../css/n/nvsog6x0g.css';
import '../../css/l/lg82ldb2m.css';
import '../../css/k/kxxhb0bfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sg1_3rx6q"/><path class="bmoq_bc5i"/><path class="nvsog6x0g"/><path class="lg82ldb2m"/><path class="kxxhb0bfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:store-add"} {...others} />);
}

export default Component;
