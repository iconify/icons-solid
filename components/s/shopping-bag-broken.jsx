import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ejx5ohb0q.css';
import '../../css/d/dajofjblj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ejx5ohb0q"/><path class="dajofjblj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-bag-broken"} {...others} />);
}

export default Component;
