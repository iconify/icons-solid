import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_pmqpftd.css';
import '../../css/l/l_n39mbhw.css';
import '../../css/g/gp3x-m3xi.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_pmqpftd"/><path class="l_n39mbhw"/><path class="gp3x-m3xi"/><path class="gj5j6cbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:zoom-in-2"} {...others} />);
}

export default Component;
