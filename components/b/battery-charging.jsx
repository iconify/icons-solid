import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/b/b6ibkqbyk.css';
import '../../css/a/awqtkvbqf.css';
import '../../css/y/yr1350itd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="b6ibkqbyk"/><path class="awqtkvbqf"/><path class="yr1350itd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-charging"} {...others} />);
}

export default Component;
