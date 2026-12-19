import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnjz3abtl.css';
import '../../css/i/iu6t_3b9r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lnjz3abtl"/><path class="iu6t_3b9r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-circle-right-twotone"} {...others} />);
}

export default Component;
