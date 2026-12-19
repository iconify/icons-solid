import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t_skff4ba.css';
import '../../css/b/bugmheb3w.css';
import '../../css/y/y_j83fbyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t_skff4ba"/><path class="bugmheb3w"/><path class="y_j83fbyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paintbucket-broken"} {...others} />);
}

export default Component;
