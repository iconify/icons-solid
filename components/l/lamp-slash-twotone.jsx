import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9nwxrb3i.css';
import '../../css/n/n_mdeccwu.css';
import '../../css/y/yzczmy_hj.css';
import '../../css/o/ohz1ypbli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s9nwxrb3i"/><path class="n_mdeccwu"/><path class="yzczmy_hj"/><path class="ohz1ypbli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-slash-twotone"} {...others} />);
}

export default Component;
