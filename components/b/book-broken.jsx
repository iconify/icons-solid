import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ejmt-tb-o.css';
import '../../css/e/evzahgx8l.css';
import '../../css/m/maypgpb1e.css';
import '../../css/t/t-007b-3c.css';
import '../../css/f/fx38fz2eg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ejmt-tb-o"/><path class="evzahgx8l"/><path class="maypgpb1e"/><path class="t-007b-3c"/><path class="fx38fz2eg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-broken"} {...others} />);
}

export default Component;
