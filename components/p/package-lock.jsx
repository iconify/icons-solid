import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbmipm97t.css';
import '../../css/h/h3-dbacdg.css';
import '../../css/f/f6zj65u1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qbmipm97t"/><rect class="h3-dbacdg"/><path class="f6zj65u1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:package-lock"} {...others} />);
}

export default Component;
