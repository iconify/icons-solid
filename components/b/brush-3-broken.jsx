import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdyehvq6z.css';
import '../../css/a/a4_0ngbzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fdyehvq6z"/><path class="a4_0ngbzd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-3-broken"} {...others} />);
}

export default Component;
