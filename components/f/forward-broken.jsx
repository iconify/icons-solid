import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbggzhb4x.css';
import '../../css/a/a62a6qdho.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vbggzhb4x"/><path class="a62a6qdho"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-broken"} {...others} />);
}

export default Component;
