import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s__8w9brr.css';
import '../../css/t/tk1fo6bip.css';
import '../../css/l/lhcbsgb-m.css';
import '../../css/c/cq74ffb6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s__8w9brr"/><path class="tk1fo6bip"/><path class="lhcbsgb-m"/><path class="cq74ffb6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-favorite-twotone"} {...others} />);
}

export default Component;
