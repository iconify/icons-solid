import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gpbq6hvcw.css';
import '../../css/f/fdt2qht6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="gpbq6hvcw"/><path class="fdt2qht6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-twotone"} {...others} />);
}

export default Component;
