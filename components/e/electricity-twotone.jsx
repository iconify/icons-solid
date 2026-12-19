import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gouorhbpk.css';
import '../../css/s/sjnf2lbzb.css';
import '../../css/k/k0ahquc6m.css';
import '../../css/f/ftebvotus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gouorhbpk"/><path class="sjnf2lbzb"/><path class="k0ahquc6m"/><path class="ftebvotus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:electricity-twotone"} {...others} />);
}

export default Component;
