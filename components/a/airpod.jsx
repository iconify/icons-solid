import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlt65bcoo.css';
import '../../css/n/nnxu-dtwf.css';
import '../../css/f/fobi2cbie.css';
import '../../css/g/g8kf7_aoo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qlt65bcoo"/><path class="nnxu-dtwf"/><path class="fobi2cbie"/><path class="g8kf7_aoo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpod"} {...others} />);
}

export default Component;
