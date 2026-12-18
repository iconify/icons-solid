import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9nkhoutd.css';
import '../../css/i/iz3pi5sah.css';
import '../../css/b/b9gr-i1gv.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y9nkhoutd"/><path class="iz3pi5sah"/><path class="b9gr-i1gv"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:grid-sidebar"} {...others} />);
}

export default Component;
