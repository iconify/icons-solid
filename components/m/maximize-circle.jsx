import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj0yk2q5n.css';
import '../../css/u/u9k3lw09c.css';
import '../../css/a/axu0v0_gj.css';
import '../../css/o/o8eeyqgyw.css';
import '../../css/d/d9ozq8c3t.css';
import '../../css/a/a51gvnbhl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lj0yk2q5n"/><path class="u9k3lw09c"/><path class="axu0v0_gj"/><path class="o8eeyqgyw"/><path class="d9ozq8c3t"/><path class="a51gvnbhl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-circle"} {...others} />);
}

export default Component;
