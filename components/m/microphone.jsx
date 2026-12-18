import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvw1a-bho.css';
import '../../css/j/jitv92tyi.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvw1a-bho"/><path class="jitv92tyi"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:microphone"} {...others} />);
}

export default Component;
