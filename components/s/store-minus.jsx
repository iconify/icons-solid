import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hufpdw50g.css';
import '../../css/b/bmoq_bc5i.css';
import '../../css/n/nvsog6x0g.css';
import '../../css/l/lg82ldb2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hufpdw50g"/><path class="bmoq_bc5i"/><path class="nvsog6x0g"/><path class="lg82ldb2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:store-minus"} {...others} />);
}

export default Component;
