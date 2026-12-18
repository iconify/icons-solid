import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pvaxdsbjv.css';
import '../../css/c/cwja6xb3w.css';
import '../../css/e/e5n8wvbzj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pvaxdsbjv"/><path class="cwja6xb3w"/><path class="e5n8wvbzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shield-search"} {...others} />);
}

export default Component;
