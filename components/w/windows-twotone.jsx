import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/t/tpwls7tzu.css';
import '../../css/u/u-ohdfa1t.css';
import '../../css/i/iml1orpbm.css';
import '../../css/v/vhgurbc7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="tpwls7tzu"/><path class="u-ohdfa1t"/><path class="iml1orpbm"/><path class="vhgurbc7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:windows-twotone"} {...others} />);
}

export default Component;
