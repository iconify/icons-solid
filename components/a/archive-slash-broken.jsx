import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/q/qei328bot.css';
import '../../css/g/ggyougttg.css';
import '../../css/n/nht9ksbdb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rsrhfac5n"/><path class="qei328bot"/><path class="ggyougttg"/><path class="nht9ksbdb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-slash-broken"} {...others} />);
}

export default Component;
