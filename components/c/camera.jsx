import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/momtzlu5j.css';
import '../../css/o/ou2gv2bzj.css';
import '../../css/c/cyknvjbna.css';
import '../../css/a/aa2cgfv6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="momtzlu5j"/><path class="ou2gv2bzj"/><path class="cyknvjbna"/><path class="aa2cgfv6e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:camera"} {...others} />);
}

export default Component;
