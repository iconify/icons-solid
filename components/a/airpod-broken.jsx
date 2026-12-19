import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvoi9abdo.css';
import '../../css/n/nnxu-dtwf.css';
import '../../css/f/fobi2cbie.css';
import '../../css/y/ywl6j5b9e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jvoi9abdo"/><path class="nnxu-dtwf"/><path class="fobi2cbie"/><path class="ywl6j5b9e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpod-broken"} {...others} />);
}

export default Component;
