import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_4--m-4l.css';
import '../../css/p/p5cve2bgh.css';
import '../../css/g/gmuj7kbxy.css';
import '../../css/d/d6ej3oi3t.css';
import '../../css/y/ymhyxqq5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a_4--m-4l"/><path class="p5cve2bgh"/><path class="gmuj7kbxy"/><path class="d6ej3oi3t"/><path class="ymhyxqq5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bus-twotone"} {...others} />);
}

export default Component;
