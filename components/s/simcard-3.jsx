import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6ytlsbvf.css';
import '../../css/h/hqdxi7b2j.css';
import '../../css/l/ldk11jbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v6ytlsbvf"/><path class="hqdxi7b2j"/><path class="ldk11jbdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-3"} {...others} />);
}

export default Component;
